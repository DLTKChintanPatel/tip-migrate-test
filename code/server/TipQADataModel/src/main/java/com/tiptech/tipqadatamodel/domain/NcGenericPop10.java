package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;

public class NcGenericPop10 extends DomainBase {
    private long ncGenericPop10Pk;
    private long ncsn;
    private String ncLetter;
    private long lineNumber;
    private long ncLetterOrd;
    private String inherent;
    private String induced;
    private String unknown;
    private String critical;
    private String major;
    private String minor;
    private String compAnalysis;
    private String postMortemCode;
    private String failure;
    private BigDecimal elapsedTimeIn;
    private BigDecimal elapsedTimeOut;
    private String fieldA;
    private String fieldB;
    private String fieldC;
    private String fieldD;
    private String fieldE;
    private String businessUnit;

    //non-db field
    private String ncLetterAndLineNumber;

    public NcGenericPop10() {
    }

    public long getNcGenericPop10Pk() {
        return ncGenericPop10Pk;
    }

    public void setNcGenericPop10Pk(long ncGenericPop10Pk) {
        this.ncGenericPop10Pk = ncGenericPop10Pk;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public long getNcLetterOrd() {
        return ncLetterOrd;
    }

    public void setNcLetterOrd(long ncLetterOrd) {
        this.ncLetterOrd = ncLetterOrd;
    }

    public String getInherent() {
        return inherent;
    }

    public void setInherent(String inherent) {
        this.inherent = inherent;
    }
    public String getInduced() {
        return induced;
    }

    public void setInduced(String induced) {
        this.induced = induced;
    }

    public String getUnknown() {
        return unknown;
    }

    public void setUnknown(String unknown) {
        this.unknown = unknown;
    }

    public String getCritical() {
        return critical;
    }

    public void setCritical(String critical) {
        this.critical = critical;
    }

    public String getMajor() {
        return major;
    }

    public void setMajor(String major) {
        this.major = major;
    }

    public String getMinor() {
        return minor;
    }

    public void setMinor(String minor) {
        this.minor = minor;
    }

    public String getCompAnalysis() {
        return compAnalysis;
    }

    public void setCompAnalysis(String compAnalysis) {
        this.compAnalysis = compAnalysis;
    }

    public String getPostMortemCode() {
        return postMortemCode;
    }

    public void setPostMortemCode(String postMortemCode) {
        this.postMortemCode = postMortemCode;
    }

    public String getFailure() {
        return failure;
    }

    public void setFailure(String failure) {
        this.failure = failure;
    }

    public BigDecimal getElapsedTimeIn() {
        return elapsedTimeIn;
    }

    public void setElapsedTimeIn(BigDecimal elapsedTimeIn) {
        this.elapsedTimeIn = elapsedTimeIn;
    }

    public BigDecimal getElapsedTimeOut() {
        return elapsedTimeOut;
    }

    public void setElapsedTimeOut(BigDecimal elapsedTimeOut) {
        this.elapsedTimeOut = elapsedTimeOut;
    }

    public String getFieldA() {
        return fieldA;
    }

    public void setFieldA(String fieldA) {
        this.fieldA = fieldA;
    }

    public String getFieldB() {
        return fieldB;
    }

    public void setFieldB(String fieldB) {
        this.fieldB = fieldB;
    }

    public String getFieldC() {
        return fieldC;
    }

    public void setFieldC(String fieldC) {
        this.fieldC = fieldC;
    }

    public String getFieldD() {
        return fieldD;
    }

    public void setFieldD(String fieldD) {
        this.fieldD = fieldD;
    }

    public String getFieldE() {
        return fieldE;
    }

    public void setFieldE(String fieldE) {
        this.fieldE = fieldE;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getNcLetterAndLineNumber() {
        return ncLetterAndLineNumber;
    }

    public void setNcLetterAndLineNumber(String ncLetterAndLineNumber) {
        this.ncLetterAndLineNumber = ncLetterAndLineNumber;
    }
}
