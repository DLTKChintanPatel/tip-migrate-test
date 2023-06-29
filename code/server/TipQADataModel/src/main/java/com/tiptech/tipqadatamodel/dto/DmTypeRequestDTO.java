// LINT_TAG 39A71DF65458A19A349D22ECB8133AFADF09E4A540E6CB81F10A8B06CABC793A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class DmTypeRequestDTO {
    
    private String businessUnit;
    private long typeRev;
    private String dmType;

    private boolean unAuthorizedDmViewer;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public String getDmType() {
        return dmType;
    }

    public void setDmType(String dmType) {
        this.dmType = dmType;
    }
    
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Corrective Action request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    public boolean getUnAuthorizedDmViewer() {
        return unAuthorizedDmViewer;
    }

    public void setUnAuthorizedDmViewer(boolean unAuthorizedDmViewer) {
        this.unAuthorizedDmViewer = unAuthorizedDmViewer;
    }

    @Override
    public String toString() {
        return "DmTypeRequestDTO{" + "businessUnit=" + businessUnit + ", typeRev=" + typeRev + ", dmType=" + dmType + '}';
    }
    
}
