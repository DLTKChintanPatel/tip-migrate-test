// LINT_TAG 7F9CFD3983CAE1737501A2FF305DA4E24E67E9DA86D0F408A3A61F8443F2C24B
/*
* To change this license header, choose License Headers in Project Properties.
* To change this template file, choose Tools | Templates
* and open the template in the editor.
*/
package com.tiptech.tipqadatamodel.dto;


import java.math.BigDecimal;
import java.util.Date;

/**
*
* @author Selva
*/
public class SFEDashboardSaveOperatorRequestDTO extends BaseRequestDTO{
   private Long workOrderOperationStepsPk;
   private String operator;
   private String operationCode;
   private String partNumber;
   private String workOrder;
   private String skillLevel;
   private String workCenter;
   private String stepOrderDesc;
   private long stepOrder;
   private long stepOrderSub;
   private long stepSn;
   private String businessUnit;
   private String whoModifiedStep;

    public Long getWorkOrderOperationStepsPk() {
        return workOrderOperationStepsPk;
    }

    public void setWorkOrderOperationStepsPk(Long workOrderOperationStepsPk) {
        this.workOrderOperationStepsPk = workOrderOperationStepsPk;
    }

    public String getOperator() {
       return operator;
   }

   public void setOperator(String operator) {
       this.operator = operator;
   }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    @Override
    public String getBusinessUnit() {
        return businessUnit;
    }

    @Override
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWorkOrder() {
       return workOrder;
   }

   public void setWorkOrder(String workOrder) {
       this.workOrder = workOrder;
   }

   public String getPartNumber() {
       return partNumber;
   }

   public void setPartNumber(String partNumber) {
       this.partNumber = partNumber;
   }

   public long getStepOrder() {
       return stepOrder;
   }

   public void setStepOrder(long stepOrder) {
       this.stepOrder = stepOrder;
   }

   public long getStepOrderSub() {
       return stepOrderSub;
   }

   public void setStepOrderSub(long stepOrderSub) {
       this.stepOrderSub = stepOrderSub;
   }

   public String getWhoModifiedStep() {
       return whoModifiedStep;
   }

   public void setWhoModifiedStep(String whoModifiedStep) {
       this.whoModifiedStep = whoModifiedStep;
   }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getStepOrderDesc() {
        return stepOrderDesc;
    }

    public void setStepOrderDesc(String stepOrderDesc) {
        this.stepOrderDesc = stepOrderDesc;
    }

    public long getStepSn() {
        return stepSn;
    }

    public void setStepSn(long stepSn) {
        this.stepSn = stepSn;
    }
}
