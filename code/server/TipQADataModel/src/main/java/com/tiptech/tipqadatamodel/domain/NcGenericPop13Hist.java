package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "NC_GENERIC_POP13_HIST")
public class NcGenericPop13Hist  extends DomainBase  {
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "COMSEC", nullable = false, length = 1)
    private String comsec;
    @Column(name = "CUST_FURNISHED_NC", nullable = false, length = 1)
    private String custFurnishedNc;
    @Column(name = "CUST_NC_NUMBER", length = 15)
    private String custNcNumber;
    @Column(name = "CUST_SCAR_NUMBER", length = 15)
    private String custScarNumber;

    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "DATE_EMAIL_SENT", length = 8)
    private Date dateEmailSent;

    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 8)
    private Date dateModified;

    @Column(name = "DEPARTMENT_RESP", length = 10)
    private String departmentResp;
    @Column(name = "EMAIL_SENT", nullable = false, length = 1)
    private String emailSent;
    @Column(name = "ESCAPE_TYPE", length = 3)
    private String escapeType;
    @Column(name = "GFE_DD1149", nullable = false, length = 1)
    private String gfeDd1149;
    @Column(name = "GFE_DD250", nullable = false, length = 1)
    private String gfeDd250;
    @Column(name = "MACHINE_NUMBER", length = 8)
    private String machineNumber;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "NC_GENERIC_POP13_HIST_PK")
    private long ncGenericPop13HistPk;
    @Column(name = "NC_LETTER", nullable = false, length = 2)
    private String ncLetter;
    @Column(name = "NC_LETTER_ORD")
    private long ncLetterOrd;
    @Column(name = "NCSN", nullable = false)
    private long ncsn;
    @Column(name = "OPERATION_NUMBER", length = 4)
    private String operationNumber;
    @Column(name = "OPTIONAL1", length = 20)
    private String optional1;
    @Column(name = "OPTIONAL2", length = 20)
    private String optional2;
    @Column(name = "PART_NUMBER_OUT", length = 50)
    private String partNumberOut;
    @Column(name = "RESP_FOR_DEFECT_1", length = 8)
    private String respForDefect1;
    @Column(name = "RESP_FOR_DEFECT_2", length = 8)
    private String respForDefect2;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Column(name = "REVISION_OUT", length = 10)
    private String revisionOut;
    @Column(name = "SALES_ORDER", length = 30)
    private String salesOrder;
    @Column(name = "SERIAL_NUMBER_OUT", length = 40)
    private String serialNumberOut;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @Column(name = "WORK_CENTER_RESP", length = 30)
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