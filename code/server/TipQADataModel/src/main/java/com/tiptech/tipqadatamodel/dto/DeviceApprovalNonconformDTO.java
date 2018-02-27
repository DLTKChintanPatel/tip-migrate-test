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
 * @author rjw
 */
public class DeviceApprovalNonconformDTO {
     private long ncsn;
     private String ncPn;
     private String ncnumber;
     private String ncStatus;
     private String ncType;
     private Long ncTypeRev;
     private String ncWhoResp;
     private Date ncDateCls;
     private String operationCode;
     private String businessUnit;
     private String workOrder;
     private Long stepOrder;
     private Long stepOrderSub;
     private String ncOpenNotUnique;
     private String autoAllocateSnAtWcl;
     private String ncReceiverNumber;

    public DeviceApprovalNonconformDTO(Object[] queryResult){
        this.ncsn = ((BigDecimal) queryResult[0]).longValue();
        this.operationCode = (String) queryResult[1];
        if (queryResult[2] != null) {
            this.stepOrder = ((BigDecimal) queryResult[2]).longValue();
        }
        if (queryResult[3] != null) {
            this.stepOrderSub = ((BigDecimal) queryResult[3]).longValue();
        }
        this.ncType = ((String) queryResult[4]);
        this.ncTypeRev = ((BigDecimal) queryResult[5]).longValue();
        this.workOrder = ((String) queryResult[6]);
        this.ncDateCls = ((Date) queryResult[7]);
        this.ncPn = ((String) queryResult[8]);
        this.ncnumber = ((String) queryResult[9]);
        this.ncStatus = ((String) queryResult[10]);
        this.ncWhoResp = ((String) queryResult[11]);
        this.businessUnit = ((String) queryResult[12]);
        this.autoAllocateSnAtWcl = ((String) queryResult[13]);
        this.ncReceiverNumber = ((String) queryResult[14]);
        this.ncOpenNotUnique = "F";
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public void setNcsn(BigDecimal ncsn){
        this.ncsn = ncsn.longValue();
    }

    public String getNcPn() {
        return ncPn;
    }

    public void setNcPn(String ncPn) {
        this.ncPn = ncPn;
    }

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }

    public Long getNcTypeRev() {
        return ncTypeRev;
    }

    public void setNcTypeRev(Long ncTypeRev) {
        this.ncTypeRev = ncTypeRev;
    }

    public void setNcTypeRev(BigDecimal ncTypeRev){
        this.ncTypeRev = ncTypeRev.longValue();
    }

    public String getNcWhoResp() {
        return ncWhoResp;
    }

    public void setNcWhoResp(String ncWhoResp) {
        this.ncWhoResp = ncWhoResp;
    }

    public Date getNcDateCls() {
        return ncDateCls;
    }

    public void setNcDateCls(Date ncDateCls) {
        this.ncDateCls = ncDateCls;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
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

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public void setStepOrder(BigDecimal stepOrder){
        this.stepOrder = stepOrder.longValue();
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public void setStepOrderSub(BigDecimal stepOrderSub){
        this.stepOrderSub = stepOrderSub.longValue();
    }

    public String getNcOpenNotUnique() {
        return ncOpenNotUnique;
    }

    public void setNcOpenNotUnique(String ncOpenNotUnique) {
        this.ncOpenNotUnique = ncOpenNotUnique;
    }

    public void setNcOpenNotUnique(char ncOpenNotUnique) {
        this.ncOpenNotUnique = String.valueOf(ncOpenNotUnique);
    }
    
    public String getAutoAllocateSnAtWcl() {
        return autoAllocateSnAtWcl;
    }
    
    public void setAutoAllocateSnAtWcl(String autoAllocateSnAtWcl) {
        this.autoAllocateSnAtWcl = autoAllocateSnAtWcl;
    }

    public String getNcReceiverNumber() {
        return ncReceiverNumber;
    }

    public void setNcReceiverNumber(String ncReceiverNumber) {
        this.ncReceiverNumber = ncReceiverNumber;
    }
    
    @Override
    public String toString() {
        return "DeviceApprovalNonconformDTO{" + "ncsn=" + ncsn + ", ncPn=" + ncPn + ", ncnumber=" + ncnumber + ", ncStatus=" + ncStatus + ", ncType=" + ncType + ", ncTypeRev=" + ncTypeRev + ", ncWhoResp=" + ncWhoResp + ", ncDateCls=" + ncDateCls + ", operationCode=" + operationCode + ", businessUnit=" + businessUnit + ", workOrder=" + workOrder + ", stepOrder=" + stepOrder + ", stepOrderSub=" + stepOrderSub + ", ncOpenNotUnique=" + ncOpenNotUnique + ", autoAllocateSnAtWcl=" + autoAllocateSnAtWcl + '}';
    }
    
    

}
