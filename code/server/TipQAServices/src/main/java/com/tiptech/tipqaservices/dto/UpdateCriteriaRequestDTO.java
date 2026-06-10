// LINT_TAG BD3535136B8D3BD206A839A4653BD960A7A8EEA47B5A498B9BB8AD9547006EF2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.math.BigDecimal;

/**
 *
 * @author Dhaivat
 */
public class UpdateCriteriaRequestDTO {

    private long amResultPk;
    private long amsn;
    private long critSn;
    private String critCode;
    private String passFailCode;
    private String operationStatus;
    private String caRequired;
    private String businessUnit;
    private String critType;
    private long resultMtsn;
    private String resultMemoText;
    private long resultAttachmentGrp;
    private String caNumber;
    private BigDecimal score;
    private String blankCritDesc;
    private long critCodeOrder;

    public long getAmResultPk() {
        return amResultPk;
    }

    public void setAmResultPk(long amResultPk) {
        this.amResultPk = amResultPk;
    }

    public long getAmsn() {
        return amsn;
    }

    public void setAmsn(long amsn) {
        this.amsn = amsn;
    }

    public long getCritSn() {
        return critSn;
    }

    public void setCritSn(long critSn) {
        this.critSn = critSn;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public String getPassFailCode() {
        return passFailCode;
    }

    public void setPassFailCode(String passFailCode) {
        this.passFailCode = passFailCode;
    }

    public String getOperationStatus() {
        return operationStatus;
    }

    public void setOperationStatus(String operationStatus) {
        this.operationStatus = operationStatus;
    }

    public String getCaRequired() {
        return caRequired;
    }

    public void setCaRequired(String caRequired) {
        this.caRequired = caRequired;
    }

    public long getResultMtsn() {
        return resultMtsn;
    }

    public void setResultMtsn(long resultMtsn) {
        this.resultMtsn = resultMtsn;
    }

    public String getResultMemoText() {
        return resultMemoText;
    }

    public void setResultMemoText(String resultMemoText) {
        this.resultMemoText = resultMemoText;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getResultAttachmentGrp() {
        return resultAttachmentGrp;
    }

    public void setResultAttachmentGrp(long resultAttachmentGrp) {
        this.resultAttachmentGrp = resultAttachmentGrp;
    }

    public String getCritType() {
        return critType;
    }

    public void setCritType(String critType) {
        this.critType = critType;
    }

    public String getCaNumber() {
        return caNumber;
    }

    public void setCaNumber(String caNumber) {
        this.caNumber = caNumber;
    }

    public BigDecimal getScore() {
        return score;
    }

    public void setScore(BigDecimal score) {
        this.score = score;
    }

    public String getBlankCritDesc() {
        return blankCritDesc;
    }

    public void setBlankCritDesc(String blankCritDesc) {
        this.blankCritDesc = blankCritDesc;
    }

    public long getCritCodeOrder() {
        return critCodeOrder;
    }

    public void setCritCodeOrder(long critCodeOrder) {
        this.critCodeOrder = critCodeOrder;
    }

    @Override
    public String toString() {
        return "UpdateCriteriaRequestDTO{" +
                "amResultPk=" + amResultPk +
                ", amsn=" + amsn +
                ", critSn=" + critSn +
                ", critCode='" + critCode + '\'' +
                ", passFailCode='" + passFailCode + '\'' +
                ", operationStatus='" + operationStatus + '\'' +
                ", caRequired='" + caRequired + '\'' +
                ", businessUnit='" + businessUnit + '\'' +
                ", critType='" + critType + '\'' +
                ", resultMtsn=" + resultMtsn +
                ", resultMemoText='" + resultMemoText + '\'' +
                ", resultAttachmentGrp=" + resultAttachmentGrp +
                ", caNumber='" + caNumber + '\'' +
                ", score=" + score +
                ", blankCritDesc='" + blankCritDesc + '\'' +
                ", critCodeOrder=" + critCodeOrder +
                '}';
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {//if (this.getBusinessUnit() == null) {
            String message = "Update Criteria List request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    
    
    
}
