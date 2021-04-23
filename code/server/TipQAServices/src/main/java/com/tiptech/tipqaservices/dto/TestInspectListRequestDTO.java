// LINT_TAG E4A1AD92D85E33DACA2A2AC7315E0B65A310B37BB3DC5EB89B226EDC78DBD196
//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.dto;

import java.math.BigDecimal;
import java.util.List;

public class TestInspectListRequestDTO {

    private String workOrder;
    private String operationCode;
    private String stepOrder;
    private String stepOrderSub;
    private long stepSn;
    private String businessUnit;
    private String masterBusinessUnit;
    private List<String> serials;
    private long operationCodeRevision;
    private String loginid;
    
    private Long planNumber;
    private Long planRevision;
    
    private Long gOperationPk;
    private String operationStatus;
    private BigDecimal qtyMfg;
    private Long GOperationHistPk;

    public Long getgOperationPk() {
        return gOperationPk;
    }

    public void setgOperationPk(Long gOperationPk) {
        this.gOperationPk = gOperationPk;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(String stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(String stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    public List<String> getSerials() {
        return serials;
    }

    public void setSerials(List<String> serials) {
        this.serials = serials;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public long getStepSn() {
        return stepSn;
    }

    public void setStepSn(long stepSn) {
        this.stepSn = stepSn;
    }

    public long getOperationCodeRevision() {
        return operationCodeRevision;
    }

    public void setOperationCodeRevision(long operationCodeRevision) {
        this.operationCodeRevision = operationCodeRevision;
    }

    public Long getPlanNumber() {
        return (planNumber != null ? planNumber : 0L);
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = (planNumber != null ? planNumber : 0L);
    }

    public Long getPlanRevision() {
        return (planRevision != null ? planRevision : 0L);
    }

    public void setPlanRevision(Long planRevision) {
        this.planRevision = (planRevision != null ? planRevision : 0L);
    }

    public String getOperationStatus() {
        return operationStatus;
    }

    public void setOperationStatus(String operationStatus) {
        this.operationStatus = operationStatus;
    }

    public BigDecimal getQtyMfg() {
        return qtyMfg;
    }

    public void setQtyMfg(BigDecimal qtyMfg) {
        this.qtyMfg = qtyMfg;
    }

    public Long getGOperationHistPk() {
        return GOperationHistPk;
    }

    public void setGOperationHistPk(Long GOperationHistPk) {
        this.GOperationHistPk = GOperationHistPk;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Test Inspection List request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
