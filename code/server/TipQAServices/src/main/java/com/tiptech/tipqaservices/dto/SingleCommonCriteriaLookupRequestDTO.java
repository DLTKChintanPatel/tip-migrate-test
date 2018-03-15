//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class SingleCommonCriteriaLookupRequestDTO extends BaseDTO{
    
    private String businessUnit;
    private String critCode;
    private Long lotQty;
    private Long critRev;
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public Long getLotQty() {
        return lotQty;
    }

    public void setLotQty(Long lotQty) {
        this.lotQty = lotQty;
    }
    
    public Long getCritRev() {
        return critRev;
    }

    public void setCritRev(Long critRevision) {
        this.critRev = critRevision;
    }
    
    @Override
    public String toString(){
        StringBuilder strBu = new StringBuilder(100)
                .append("Class : ")
                .append(getClass().getCanonicalName())
                .append("/n businessUnit : ")
                .append(this.businessUnit)
                .append("/n critCode : ")
                .append(this.critCode)
                .append("/n lotQty : ")
                .append(this.lotQty);

        return strBu.toString();
    }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Single Common Criteria Lookup request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
