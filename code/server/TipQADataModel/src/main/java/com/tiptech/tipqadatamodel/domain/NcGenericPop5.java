package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "NC_GENERIC_POP5")
public class NcGenericPop5 extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "NC_GENERIC_POP5_PK")
    private long ncGenericPop5Pk;
    @Column(name = "ACTIVITY", length = 1)
    private String activity;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "DATE_CODE", length = 6)
    private String dateCode;
    @Column(name = "FAULT_CORRECTED", length = 1)
    private String faultCorrected;
    @Column(name = "LINE_NUMBER", nullable = false)
    private long lineNumber;
    @Column(name = "MFG_NAME", length = 20)
    private String mfgName;
    @Column(name = "MFG_PART_NUMBER", length = 16)
    private String mfgPartNumber;
    @Column(name = "MTL_ISSUE_IND", length = 1)
    private String mtlIssueInd;
    @Column(name = "MTL_REQ_FLAG", length = 1)
    private String mtlReqFlag;
    @Column(name = "NC_LETTER", nullable = false, length = 2)
    private String ncLetter;
    @Column(name = "NC_LETTER_ORD")
    private long ncLetterOrd;
    @Column(name = "NCSN", nullable = false)
    private long ncsn;
    @Column(name = "QTY_REQUIRED")
    private BigDecimal qtyRequired;
    @Column(name = "REFERENCE_DESIG", length = 8)
    private String referenceDesig;
    @Column(name = "TEMPERATURE", length = 1)
    private String temperature;
    @Column(name = "TEST_TYPE", length = 1)
    private String testType;

    public long getNcGenericPop5Pk() {
        return ncGenericPop5Pk;
    }

    public void setNcGenericPop5Pk(long ncGenericPop5Pk) {
        this.ncGenericPop5Pk = ncGenericPop5Pk;
    }

    public String getActivity() {
        return activity;
    }

    public void setActivity(String activity) {
        this.activity = activity;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getDateCode() {
        return dateCode;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }

    public String getFaultCorrected() {
        return faultCorrected;
    }

    public void setFaultCorrected(String faultCorrected) {
        this.faultCorrected = faultCorrected;
    }

    public long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public String getMfgName() {
        return mfgName;
    }

    public void setMfgName(String mfgName) {
        this.mfgName = mfgName;
    }

    public String getMfgPartNumber() {
        return mfgPartNumber;
    }

    public void setMfgPartNumber(String mfgPartNumber) {
        this.mfgPartNumber = mfgPartNumber;
    }

    public String getMtlIssueInd() {
        return mtlIssueInd;
    }

    public void setMtlIssueInd(String mtlIssueInd) {
        this.mtlIssueInd = mtlIssueInd;
    }

    public String getMtlReqFlag() {
        return mtlReqFlag;
    }

    public void setMtlReqFlag(String mtlReqFlag) {
        this.mtlReqFlag = mtlReqFlag;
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

    public BigDecimal getQtyRequired() {
        return qtyRequired;
    }

    public void setQtyRequired(BigDecimal qtyRequired) {
        this.qtyRequired = qtyRequired;
    }

    public String getReferenceDesig() {
        return referenceDesig;
    }

    public void setReferenceDesig(String referenceDesig) {
        this.referenceDesig = referenceDesig;
    }

    public String getTemperature() {
        return temperature;
    }

    public void setTemperature(String temperature) {
        this.temperature = temperature;
    }

    public String getTestType() {
        return testType;
    }

    public void setTestType(String testType) {
        this.testType = testType;
    }
}