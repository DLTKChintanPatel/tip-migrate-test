//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dto;

import java.sql.Timestamp;
import java.util.Date;

public class NonconformanceDTO {
    
    private String sn;
    private String ncnumber;
    private String ncStatus;
    private String operationCode;
    private Long stepOrder;
    private Long subStepOrder;
    private Date ncDateCreat;
    private String ncInspector;
    private Date ncDateCls;
    private String whoModified;
    private String ncPn;
    private String partDesc;
    
    public NonconformanceDTO(Object[] queryResponse){
        this.sn = (String)queryResponse[0];
        this.ncnumber = (String)queryResponse[0];
        this.ncStatus = (String)queryResponse[0];
        this.operationCode = (String)queryResponse[0];
        this.stepOrder = (Long)queryResponse[0];
        this.subStepOrder = (Long)queryResponse[0];
        this.ncDateCreat = (Timestamp)queryResponse[0];
        this.ncInspector = (String)queryResponse[0];
        this.ncDateCls = (Timestamp)queryResponse[0];
        this.whoModified = (String)queryResponse[0];
        this.ncPn = (String)queryResponse[0];
        this.partDesc = (String)queryResponse[0];
    }

    public String getSn() {
        return sn;
    }

    public void setSn(String sn) {
        this.sn = sn;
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

    public Long getStepOrderSub() {
        return subStepOrder;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.subStepOrder = stepOrderSub;
    }

    public Date getNcDateCreat() {
        return ncDateCreat;
    }

    public void setNcDateCreat(Date ncDateCreat) {
        this.ncDateCreat = ncDateCreat;
    }

    public String getNcInspector() {
        return ncInspector;
    }

    public void setNcInspector(String ncInspector) {
        this.ncInspector = ncInspector;
    }

    public Date getNcDateCls() {
        return ncDateCls;
    }

    public void setNcDateCls(Date ncDateCls) {
        this.ncDateCls = ncDateCls;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getNcPn() {
        return ncPn;
    }

    public void setNcPn(String ncPn) {
        this.ncPn = ncPn;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }
}
