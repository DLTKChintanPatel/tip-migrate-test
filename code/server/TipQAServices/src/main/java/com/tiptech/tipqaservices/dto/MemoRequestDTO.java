// LINT_TAG C2AF852D9C35E25F02058CE9452FA44ABA8A2B23CF91F4BCF5BCEB00861CC2E3
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class MemoRequestDTO extends BaseDTO {
    private String moduleType;
    private String rStatus;
    private long mtsn;
    private String businessUnit;
    private String useHistory;
    
    public MemoRequestDTO() {
    }

    public MemoRequestDTO(String moduleType, String rStatus, long mtsn) {
        this.moduleType = moduleType;
        this.rStatus = rStatus;
        this.mtsn = mtsn;
    }

    public MemoRequestDTO(String moduleType, String rStatus, long mtsn, String businessUnit) {
        this.moduleType = moduleType;
        this.rStatus = rStatus;
        this.mtsn = mtsn;
        this.businessUnit = businessUnit;
    }

    public MemoRequestDTO(String moduleType, String rStatus, long mtsn, String businessUnit, String useHistory) {
        this.moduleType = moduleType;
        this.rStatus = rStatus;
        this.mtsn = mtsn;
        this.businessUnit = businessUnit;
        this.useHistory = useHistory;
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public void setMtsn(long mtsn) {
        this.mtsn = mtsn;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public String getrStatus() {
        return rStatus;
    }

    public long getMtsn() {
        return mtsn;
    }

    public String getModuleType() {
        return moduleType;
    }

    public String getUseHistory() {
        return useHistory;
    }

    public void setUseHistory(String useHistory) {
        this.useHistory = useHistory;
    }
    
    @Override
    public String toString(){
        StringBuilder strBu = new StringBuilder(100)
                .append("Class : ")
                .append(getClass().getCanonicalName())
                .append("/n moduleType : ")
                .append(this.moduleType)
                .append("/n rStatus : ")
                .append(this.rStatus)
                .append("/n mtsn : ")
                .append(this.mtsn)
                .append("/n businessUnit : ")
                .append(this.businessUnit);
                
            return strBu.toString(); 
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {//if (this.getBusinessUnit() == null) {
            String message = "Memo request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
    
    
}
