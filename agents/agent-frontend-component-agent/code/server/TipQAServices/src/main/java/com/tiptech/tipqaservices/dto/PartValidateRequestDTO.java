// LINT_TAG DFC123570CE2A1DED5798CA6F5DF0B4DEDA6AAA2021D5FB53CC08598E379F7CF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class PartValidateRequestDTO {
    
    private String partNumber; 
    private String mfgPartNumber;
    private String businessUnit;

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getMfgPartNumber() {
        return mfgPartNumber;
    }

    public void setMfgPartNumber(String mfgPartNumber) {
        this.mfgPartNumber = mfgPartNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getPartNumber() == null) {
            String message = "Part Validate request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nPart Number : " + getPartNumber();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "PartValidateRequestDTO{" + "partNumber=" + partNumber + ", mfgPartNumber=" + mfgPartNumber + ", businessUnit=" + businessUnit + '}';
    }

}
