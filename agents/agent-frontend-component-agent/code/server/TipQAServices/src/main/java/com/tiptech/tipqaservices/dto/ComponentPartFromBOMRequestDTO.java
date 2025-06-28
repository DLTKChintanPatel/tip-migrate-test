//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.dto;

public class ComponentPartFromBOMRequestDTO {

    private String serialnum;
    private String partNumber;
    private String partRev;
    private String businessUnit;
    private String refDesignator;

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

    public String getPartRev() {
        return partRev;
    }

    public void setPartRev(String partRev) {
        this.partRev = partRev;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getRefDesignator() {
        return refDesignator;
    }

    public void setRefDesignator(String refDesignator) {
        this.refDesignator = refDesignator;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getPartNumber() == null || this.getRefDesignator() == null) {
            String message = "Component Part From BOM request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nPart Number : " + getPartNumber()
                    + ":\nRef Designator : " + getRefDesignator();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
