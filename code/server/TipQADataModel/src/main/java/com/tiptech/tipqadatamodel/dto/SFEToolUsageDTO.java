// LINT_TAG D1E85AB4DB83C3906AE6449C146CCCCFBFDEAA3D67D4A2F5885ECA9F085A1C26
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;


/**
 *
 * @author Anand
 */
public class SFEToolUsageDTO {
    
    private long gtUsageSn;
    private String toolNum;
    private String toolNumDesc;
    private Date dateUsed;
    private long gtMasterUsagePk;
    private long moduleSn;
    private String module;
    private String partNumber;
    private String loginid;
    private String businessUnit;
    private String workOrder;
    private String operation;
    private Long stepOrder;
    private String deptNumber;
    private Long stepOrderSub;
    private String toolFamily;
    private String userBusinessUnit;

    public SFEToolUsageDTO(){
        
    }
    
    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getToolNumDesc() {
        return toolNumDesc;
    }

    public void setToolNumDesc(String toolNumDesc) {
        this.toolNumDesc = toolNumDesc;
    }

    public long getGtUsageSn() {
        return gtUsageSn;
    }

    public void setGtUsageSn(long gtUsageSn) {
        this.gtUsageSn = gtUsageSn;
    }

    public Date getDateUsed() {
        return dateUsed;
    }

    public void setDateUsed(Date dateUsed) {
        this.dateUsed = dateUsed;
    }

    public long getGtMasterUsagePk() {
        return gtMasterUsagePk;
    }

    public void setGtMasterUsagePk(long gtMasterUsagePk) {
        this.gtMasterUsagePk = gtMasterUsagePk;
    }

    public long getModuleSn() {
        return moduleSn;
    }

    public void setModuleSn(long moduleSn) {
        this.moduleSn = moduleSn;
    }

    public String getModule() {
        return module;
    }

    public void setModule(String module) {
        this.module = module;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getOperation() {
        return operation;
    }

    public void setOperation(String operation) {
        this.operation = operation;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getDeptNumber() {
        return deptNumber;
    }

    public void setDeptNumber(String deptNumber) {
        this.deptNumber = deptNumber;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getToolFamily() {
        return toolFamily;
    }

    public void setToolFamily(String toolFamily) {
        this.toolFamily = toolFamily;
    }

    public String getUserBusinessUnit() {
        return userBusinessUnit;
    }

    public void setUserBusinessUnit(String userBusinessUnit) {
        this.userBusinessUnit = userBusinessUnit;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
