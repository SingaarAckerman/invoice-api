from datetime import date
from decimal import Decimal
from model import Response

def number_to_words_indian(n):
    ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
            "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen",
            "Sixteen", "Seventeen", "Eighteen", "Nineteen"]
    tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"]

    def two_digit_word(num):
        if num < 20:
            return ones[num]
        return tens[num // 10] + (" " + ones[num % 10] if num % 10 else "")

    def three_digit_word(num):
        hundred = num // 100
        rest = num % 100
        if hundred and rest:
            return ones[hundred] + " Hundred and " + two_digit_word(rest)
        elif hundred:
            return ones[hundred] + " Hundred"
        else:
            return two_digit_word(rest)

    crore = n // 10000000
    n %= 10000000
    lakh = n // 100000
    n %= 100000
    thousand = n // 1000
    n %= 1000
    hundred = n

    words = []
    if crore:
        words.append(three_digit_word(crore) + " Crore")
    if lakh:
        words.append(three_digit_word(lakh) + " Lakh")
    if thousand:
        words.append(three_digit_word(thousand) + " Thousand")
    if hundred:
        words.append(three_digit_word(hundred))

    return " ".join(words) + " Only"

def generate_invoice_no(request):
    today = date.today()
    if today.month <= 3:
        start_year = today.year - 1
        end_year = today.year
    else:
        start_year = today.year
        end_year = today.year + 1
    return f"{start_year}-{str(end_year)[-2:]}-TI-{request.invoice_no:03}"

def calculate_gst(gross_amount, request):
    if request.gstin.startswith("33"):
        return round(gross_amount * Decimal("0.09"), 2), Decimal("0")
    else:
        return Decimal("0"), round(gross_amount * Decimal("0.18"), 2)

def calculate_tcs(gross_amount, gst, igst, request):
    if request.tcs_ind:
        return round((gross_amount + (2 * gst) + igst) * Decimal("0.01"), 2)
    else:
        return Decimal("0")

def calculate_roundoff(total_amount):
    whole = int(total_amount)
    decimal = total_amount - Decimal(whole)
    if decimal >= 0.5:
        return round(1 - decimal, 2)
    else:        
        return round(-decimal, 2)

def calculated_data(request):
    invoice_number = generate_invoice_no(request)
    invoice_date = request.date.strftime("%d-%m-%Y")
    gross_amount = round(Decimal(request.quantity) * Decimal(request.rate), 2)
    gst, igst = calculate_gst(gross_amount, request)
    tcs = calculate_tcs(gross_amount, gst, igst, request)
    total_amount = round(gross_amount + (2 * gst) + igst + tcs, 2)
    round_off = calculate_roundoff(total_amount)
    grand_total = int(total_amount + round_off)
    amount_in_words = number_to_words_indian(grand_total)
    return Response(
        invoice_number=invoice_number,
        date=invoice_date,
        buyer_name=request.buyer_name,
        buyer_address=request.buyer_address,
        vehicle_no=request.vehicle_no,
        delivery_place=request.delivery_place,
        e_way_bill_no=request.e_way_bill_no,
        gstin=request.gstin,
        description=request.description,
        hsn_code=request.hsn_code,
        unit=request.unit,
        quantity=request.quantity,
        rate=request.rate,
        gross_amount=gross_amount,
        gst=gst,
        igst=igst,
        tcs=tcs,
        total_amount=total_amount,
        round_off=round_off,
        grand_total=grand_total,
        amount_in_words=amount_in_words
    )
