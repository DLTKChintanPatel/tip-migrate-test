/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author avmin
 */
public class InspectionMemoRequestDTO {
    private String critType;
    private long critSN;
    private String critCode;
    private long critRev;
    private String businessUnit;
    private String reqCritApproval;
    
    private MemoRequestDTO memoRequestDTO;

    public String getCritType() {
        return critType;
    }

    public void setCritType(String critType) {
        this.critType = critType;
    }

    public long getCritSN() {
        return critSN;
    }

    public void setCritSN(long critSN) {
        this.critSN = critSN;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public long getCritRev() {
        return critRev;
    }

    public void setCritRev(long critRev) {
        this.critRev = critRev;
    }

    public MemoRequestDTO getMemoRequestDTO() {
        return memoRequestDTO;
    }

    public void setMemoRequestDTO(MemoRequestDTO memoRequestDTO) {
        this.memoRequestDTO = memoRequestDTO;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getReqCritApproval() {
        return reqCritApproval;
    }
    public void setReqCritApproval(String reqCritApproval) {
        this.reqCritApproval = reqCritApproval;
    }
    
    @Override
    public String toString(){
        StringBuilder strBu = new StringBuilder(100)
                .append("Class : ")
                .append(getClass().getCanonicalName())
                .append("/n critType : ")
                .append(this.critType)
                .append("/n critSN : ")
                .append(this.critSN)
                .append("/n critCode : ")
                .append(this.critCode)
                .append("/n critRev : ")
                .append(this.critRev)
                .append("/n businessUnit : ")
                .append(this.businessUnit)
                .append("/n reqCritApproval : ")
                .append(this.reqCritApproval);
                  
            return strBu.toString(); 
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Inspection Memo request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
