//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.dto;

import java.math.BigDecimal;
import java.util.Date;


public class InspectionListingResponseDTO extends BaseDTO{
    private String serialNum;
    private Long ispn;
    private String ispnStatus;
    private String operationCode;
    private Long stepOrder;
    private Long stepOrderSub;
    private Date dateInsp;
    private String startedBy;
    private Date dateCompleted;
    private String inspBy;
    private String partNumber;
    private String partDesc;

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    public Long getIspn() {
        return ispn;
    }

    public void setIspn(Long ispn) {
        this.ispn = ispn;
    }
    
    public void setIspn(BigDecimal ispn){
        this.ispn = ispn.longValue();
    }

    public String getIspnStatus() {
        return ispnStatus;
    }

    public void setIspnStatus(String ispnStatus) {
        this.ispnStatus = ispnStatus;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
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

    public Date getDateInsp() {
        return dateInsp;
    }

    public void setDateInsp(Date dateInsp) {
        this.dateInsp = dateInsp;
    }

    public String getStartedBy() {
        return startedBy;
    }

    public void setStartedBy(String startedBy) {
        this.startedBy = startedBy;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public String getInspBy() {
        return inspBy;
    }

    public void setInspBy(String inspBy) {
        this.inspBy = inspBy;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }
}
