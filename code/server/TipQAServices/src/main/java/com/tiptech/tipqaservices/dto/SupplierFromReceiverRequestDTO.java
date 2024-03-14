package com.tiptech.tipqaservices.dto;

public class SupplierFromReceiverRequestDTO {

    private String serialnum;
    private String partNumber;
    private String businessUnit;

    public String getSerialnum() {
        return serialnum;
    }

    public void setSerialnum(String serialnum) {
        this.serialnum = serialnum;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getPartNumber() == null || this.getSerialnum() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nPart Number : " + getPartNumber()
                    + ":\nSerial Num : " + getSerialnum();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

}
