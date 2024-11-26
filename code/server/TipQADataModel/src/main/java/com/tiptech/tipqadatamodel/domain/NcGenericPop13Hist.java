package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class NcGenericPop13Hist  extends DomainBase  {
    private String businessUnit;
    private String comsec;
    private String custFurnishedNc;
    private String custNcNumber;
    private String custScarNumber;

    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateEmailSent;

    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateModified;

    private String departmentResp;
    private String emailSent;
    private String escapeType;
    private String gfeDd1149;
    private String gfeDd250;
    private String machineNumber;
    private long ncGenericPop13HistPk;
    private String ncLetter;
    private long ncLetterOrd;
    private long ncsn;
    private String operationNumber;
    private String optional1;
    private String optional2;
    private String partNumberOut;
    private String respForDefect1;
    private String respForDefect2;
    private long revision;
    private String revisionOut;
    private String salesOrder;
    private String serialNumberOut;
    private String whoModified;
    private String workCenterResp;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getComsec() {
        return comsec;
    }

    public void setComsec(String comsec) {
        this.comsec = comsec;
    }

    public String getCustFurnishedNc() {
        return custFurnishedNc;
    }

    public void setCustFurnishedNc(String custFurnishedNc) {
        this.custFurnishedNc = custFurnishedNc;
    }

    public String getCustNcNumber() {
        return custNcNumber;
    }

    public void setCustNcNumber(String custNcNumber) {
        this.custNcNumber = custNcNumber;
    }

    public String getCustScarNumber() {
        return custScarNumber;
    }

    public void setCustScarNumber(String custScarNumber) {
        this.custScarNumber = custScarNumber;
    }

    public Date getDateEmailSent() {
        return dateEmailSent;
    }

    public void setDateEmailSent(Date dateEmailSent) {
        this.dateEmailSent = dateEmailSent;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getDepartmentResp() {
        return departmentResp;
    }

    public void setDepartmentResp(String departmentResp) {
        this.departmentResp = departmentResp;
    }

    public String getEmailSent() {
        return emailSent;
    }

    public void setEmailSent(String emailSent) {
        this.emailSent = emailSent;
    }

    public String getEscapeType() {
        return escapeType;
    }

    public void setEscapeType(String escapeType) {
        this.escapeType = escapeType;
    }

    public String getGfeDd1149() {
        return gfeDd1149;
    }

    public void setGfeDd1149(String gfeDd1149) {
        this.gfeDd1149 = gfeDd1149;
    }

    public String getGfeDd250() {
        return gfeDd250;
    }

    public void setGfeDd250(String gfeDd250) {
        this.gfeDd250 = gfeDd250;
    }

    public String getMachineNumber() {
        return machineNumber;
    }

    public void setMachineNumber(String machineNumber) {
        this.machineNumber = machineNumber;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public long getNcLetterOrd() {
        return ncLetterOrd;
    }

    public void setNcLetterOrd(long ncLetterOrd) {
        this.ncLetterOrd = ncLetterOrd;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getOperationNumber() {
        return operationNumber;
    }

    public void setOperationNumber(String operationNumber) {
        this.operationNumber = operationNumber;
    }

    public String getOptional1() {
        return optional1;
    }

    public void setOptional1(String optional1) {
        this.optional1 = optional1;
    }

    public String getOptional2() {
        return optional2;
    }

    public void setOptional2(String optional2) {
        this.optional2 = optional2;
    }

    public String getPartNumberOut() {
        return partNumberOut;
    }

    public void setPartNumberOut(String partNumberOut) {
        this.partNumberOut = partNumberOut;
    }

    public String getRespForDefect1() {
        return respForDefect1;
    }

    public void setRespForDefect1(String respForDefect1) {
        this.respForDefect1 = respForDefect1;
    }

    public String getRespForDefect2() {
        return respForDefect2;
    }

    public void setRespForDefect2(String respForDefect2) {
        this.respForDefect2 = respForDefect2;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getRevisionOut() {
        return revisionOut;
    }

    public void setRevisionOut(String revisionOut) {
        this.revisionOut = revisionOut;
    }

    public String getSalesOrder() {
        return salesOrder;
    }

    public void setSalesOrder(String salesOrder) {
        this.salesOrder = salesOrder;
    }

    public String getSerialNumberOut() {
        return serialNumberOut;
    }

    public void setSerialNumberOut(String serialNumberOut) {
        this.serialNumberOut = serialNumberOut;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getWorkCenterResp() {
        return workCenterResp;
    }

    public void setWorkCenterResp(String workCenterResp) {
        this.workCenterResp = workCenterResp;
    }

    public long getNcGenericPop13HistPk() {
        return ncGenericPop13HistPk;
    }

    public void setNcGenericPop13HistPk(long ncGenericPop13HistPk) {
        this.ncGenericPop13HistPk = ncGenericPop13HistPk;
    }
}
