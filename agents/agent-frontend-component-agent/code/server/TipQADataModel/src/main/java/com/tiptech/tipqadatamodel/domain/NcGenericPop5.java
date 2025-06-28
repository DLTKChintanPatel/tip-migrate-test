package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;

public class NcGenericPop5 extends DomainBase {
    private long ncGenericPop5Pk;
    private String activity;
    private String businessUnit;
    private String dateCode;
    private String faultCorrected;
    private long lineNumber;
    private String mfgName;
    private String mfgPartNumber;
    private String mtlIssueInd;
    private String mtlReqFlag;
    private String ncLetter;
    private long ncLetterOrd;
    private long ncsn;
    private BigDecimal qtyRequired;
    private String referenceDesig;
    private String temperature;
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
