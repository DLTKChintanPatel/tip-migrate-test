// LINT_TAG 8ACAD910F75AFBBEDF968E1830D63ED715E432B89485F158BAA9A17E20B450F0
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.enums.ItemMasterHoldCheck;

public class ItemMasterHoldRequestDTO extends UserLoginResponseDTO{
    public String partNumber;
    public ItemMasterHoldCheck holdCheck;
    
    private long holdsn; // This is to get Item master hold Audit List

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public ItemMasterHoldCheck getHoldCheck() {
        return holdCheck;
    }

    public void setHoldCheck(ItemMasterHoldCheck holdCheck) {
        this.holdCheck = holdCheck;
    }

    public void setHoldCheck(int value) {
        this.holdCheck = ItemMasterHoldCheck.forValue(value);
    }

    public long getHoldsn() {
        return holdsn;
    }

    public void setHoldsn(long holdsn) {
        this.holdsn = holdsn;
    }
    
    
    
    @Override
    public String toString(){
        StringBuilder strBu = new StringBuilder(100)
                .append("Class : ")
                .append(getClass().getCanonicalName())
                .append("/n partNumber : ")
                .append(this.partNumber)
                .append("/n holdCheck : ")
                .append(this.holdCheck);
               
            return strBu.toString(); 
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Item Master Hold request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
