// LINT_TAG 35304E3B9BA8853C0A3BA36736F1B5291B8C0FF83E068E07713FFF17D60EB988
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author jmc
 */
public class DmDocumentRequestDTO {
    private String supplierNumber;
    private String siteCode;
    private String businessUnit;
    private Long dmsn;
    private String dmStatus; // This is used for dm processToNextStatus
    private String assignTo;

    private boolean byPassSecondary = false;
    private boolean byPassParent = false;
    private boolean childCheckConfirmed = false;
    private String byPassUpdateChild;
    private String useSystemCalculatedDate;
    private int reqLevel;

    private DmSupplierDTO[] suppliers;

    private DmCustomersDTO[] customers;
    private boolean childWarningAcknowledged;

    public DmDocumentRequestDTO() {
        reqLevel = 0;
    }

    public DmDocumentRequestDTO(String businessUnit, Long dmsn, String dmStatus) {
        this.businessUnit = businessUnit;
        this.dmsn = dmsn;
        this.dmStatus = dmStatus;
        this.reqLevel = 0;
    }

    public String getByPassUpdateChild() {
        return byPassUpdateChild;
    }

    public void setByPassUpdateChild(String byPassUpdateChild) {
        this.byPassUpdateChild = byPassUpdateChild;
    }

    public boolean isByPassParent() {
        return byPassParent;
    }

    public void setByPassParent(boolean byPassParent) {
        this.byPassParent = byPassParent;
    }

    public boolean isByPassSecondary() {
        return byPassSecondary;
    }

    public void setByPassSecondary(boolean byPassSecondary) {
        this.byPassSecondary = byPassSecondary;
    }

    public Long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getDmStatus() {
        return dmStatus;
    }

    public void setDmStatus(String dmStatus) {
        this.dmStatus = dmStatus;
    }

    public String getUseSystemCalculatedDate() {
        return useSystemCalculatedDate;
    }

    public void setUseSystemCalculatedDate(String useSystemCalculatedDate) {
        this.useSystemCalculatedDate = useSystemCalculatedDate;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "DM Document request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
                    //+ ":\nDMSN : " + getDmsn();
                    //+ ":\nSite Code : " + getSiteCode()
                    //+ ":\nSupplier Number : " + getSupplierNumber();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    public int getReqLevel() {
        return reqLevel;
    }

    public void setReqLevel(int reqLevel) {
        this.reqLevel = reqLevel;
    }

    public boolean isChildCheckConfirmed() {
        return childCheckConfirmed;
    }

    public void setChildCheckConfirmed(boolean childCheckConfirmed) {
        this.childCheckConfirmed = childCheckConfirmed;
    }

    public String getAssignTo() {
        return assignTo;
    }

    public void setAssignTo(String assignTo) {
        this.assignTo = assignTo;
    }

    public DmSupplierDTO[] getSuppliers() {
        return suppliers;
    }

    public void setSuppliers(DmSupplierDTO[] suppliers) {
        this.suppliers = suppliers;
    }

    public DmCustomersDTO[] getCustomers() {
        return customers;
    }

    public void setCustomers(DmCustomersDTO[] customers) {
        this.customers = customers;
    }

    public boolean isChildWarningAcknowledged() {
        return childWarningAcknowledged;
    }

    public void setChildWarningAcknowledged(boolean childWarningAcknowledged) {
        this.childWarningAcknowledged = childWarningAcknowledged;
    }
}
