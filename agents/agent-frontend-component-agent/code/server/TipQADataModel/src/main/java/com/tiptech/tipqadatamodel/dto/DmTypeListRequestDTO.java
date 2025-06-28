// LINT_TAG C4D07CBDAF35974AD45E0C65B94043DFDDD22E0E9D280C498A65ACC90342D890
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
public class DmTypeListRequestDTO extends BaseRequestDTO {

    private String businessUnit;
    private String dmTypeCode;
    private String typeDesc;
    private boolean forDmViewerQuery;
    private boolean forDmFindForm;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getDmTypeCode() {
        return dmTypeCode;
    }

    public void setDmTypeCode(String dmTypeCode) {
        this.dmTypeCode = dmTypeCode;
    }

    public String getTypeDesc() {
        return typeDesc;
    }

    public void setTypeDesc(String typeDesc) {
        this.typeDesc = typeDesc;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null && !this.forDmViewerQuery) {
            String message = "Corrective Action request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return "DmTypeListRequestDTO{" + "businessUnit=" + businessUnit + ", dmTypeCode=" + dmTypeCode + ", typeDesc=" + typeDesc + '}';
    }

    public boolean getForDmViewerQuery() {
        return forDmViewerQuery;
    }

    public void setForDmViewerQuery(boolean forDmViewerQuery) {
        this.forDmViewerQuery = forDmViewerQuery;
    }

    public boolean isForDmFindForm() {
        return forDmFindForm;
    }

    public void setForDmFindForm(boolean forDmFindForm) {
        this.forDmFindForm = forDmFindForm;
    }
}
