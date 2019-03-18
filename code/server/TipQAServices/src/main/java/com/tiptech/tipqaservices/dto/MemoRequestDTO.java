// LINT_TAG 79CC864CEA69CAC7699112130FD8A5C638200DC39E08BDD8245D0DD932F2303A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class MemoRequestDTO extends BaseDTO {
    private String moduleType;
    private String rStatus;
    private long mtsn;
    private String businessUnit;
    private boolean isConvertFromRTF = true;

    public MemoRequestDTO() {
    }

    public MemoRequestDTO(String moduleType, String rStatus, long mtsn) {
        this.moduleType = moduleType;
        this.rStatus = rStatus;
        this.mtsn = mtsn;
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
    
    public boolean isIsConvertFromRTF() {
        return isConvertFromRTF;
    }

    public void setIsConvertFromRTF(boolean isConvertFromRTF) {
        this.isConvertFromRTF = isConvertFromRTF;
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
                .append("/n isConvertFromRTF : ")
                .append(this.isConvertFromRTF)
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
