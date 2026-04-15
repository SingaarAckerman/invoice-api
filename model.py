from pydantic import BaseModel 
from datetime import date
from decimal import Decimal


class Common(BaseModel):
    buyer_name: str
    buyer_address: str
    vehicle_no: str
    delivery_place: str
    e_way_bill_no: str
    gstin: str
    description: str
    hsn_code: int
    unit: str
    quantity: int
    rate: Decimal

class Request(Common):
    invoice_no: int
    date: date
    tcs_ind: bool

class Response(Common):
    invoice_number: str
    date: str
    buyer_name: str
    buyer_address: str
    vehicle_no: str
    delivery_place: str
    e_way_bill_no: str
    gstin: str
    description: str
    hsn_code: int
    quantity: int
    rate: Decimal
    gross_amount: Decimal
    gst: Decimal
    igst: Decimal
    tcs: Decimal
    total_amount: Decimal
    round_off: Decimal
    grand_total: Decimal
    amount_in_words: str
