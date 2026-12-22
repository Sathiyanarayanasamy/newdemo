from fastapi import FastAPI, Depends, HTTPException, Header, status
from pydantic import BaseModel
from typing import List
import os

app = FastAPI(
    title="Mock ITR Agent Integration Sandbox",
    description="A developer sandbox containing mock taxpayer profiles and compliance indicators for testing agents.",
    version="1.0.0"
)

# Set ITR_API_KEY in your backend hosting environment. Never put it in frontend code.
VALID_API_KEYS = {os.getenv("ITR_API_KEY", "change-this-demo-key")}

def verify_api_key(x_api_key: str = Header(..., description="Your secret agent API Key")):
    if x_api_key not in VALID_API_KEYS:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Unauthorized: Invalid or missing API Key"
        )
    return x_api_key

class TaxpayerProfile(BaseModel):
    name: str
    business: str
    pan: str
    gstin: str
    udyam_number: str
    bank_account: str
    ifsc: str
    mobile: str
    email: str

TAX_PAYERS_DATA = [
    {"name":"Yuvaraj","business":"Yuvaraj Agro Traders","pan":"ZZZPY0001A","gstin":"33ZZZPY0001A1ZW","udyam_number":"UDYAM-TN-00-0000001","bank_account":"90000000001","ifsc":"DEMO0000001","mobile":"+91 90000 00001","email":"yuvaraj.demo@example.com"},
    {"name":"Mohanapriya","business":"Mohanapriya Textiles","pan":"ZZZPM0002A","gstin":"34ZZZPM0002A1Z5","udyam_number":"UDYAM-PY-00-0000002","bank_account":"90000000002","ifsc":"DEMO0000001","mobile":"+91 90000 00002","email":"mohanapriya.demo@example.com"},
    {"name":"Sowmiya","business":"Sowmiya Foods","pan":"ZZZPS0003A","gstin":"33ZZZPS0003A1Z0","udyam_number":"UDYAM-TN-00-0000003","bank_account":"90000000003","ifsc":"DEMO0000001","mobile":"+91 90000 00003","email":"sowmiya.demo@example.com"},
    {"name":"Sathiya","business":"Sathiya Electricals","pan":"ZZZPS0004A","gstin":"29ZZZPS0004A1ZO","udyam_number":"UDYAM-KA-00-0000004","bank_account":"90000000004","ifsc":"DEMO0000001","mobile":"+91 90000 00004","email":"sathiya.demo@example.com"},
    {"name":"Nithya","business":"Nithya Stationers","pan":"ZZZPN0005A","gstin":"32ZZZPN0005A1Z5","udyam_number":"UDYAM-KL-00-0000005","bank_account":"90000000005","ifsc":"DEMO0000001","mobile":"+91 90000 00005","email":"nithya.demo@example.com"}
]

@app.get("/api/v1/taxpayers", response_model=List[TaxpayerProfile])
def list_taxpayers(api_key: str = Depends(verify_api_key)):
    return TAX_PAYERS_DATA

@app.get("/api/v1/taxpayers/{pan}", response_model=TaxpayerProfile)
def get_taxpayer_by_pan(pan: str, api_key: str = Depends(verify_api_key)):
    for taxpayer in TAX_PAYERS_DATA:
        if taxpayer["pan"].upper() == pan.upper():
            return taxpayer
    raise HTTPException(status_code=404, detail="Taxpayer profile not found with that PAN identifier.")
