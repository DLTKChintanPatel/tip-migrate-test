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
@Table(name = "NC_GENERIC_POP10")
public class NcGenericPop10 extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "NC_GENERIC_POP10_PK")
    private long ncGenericPop10Pk;
    @Column(name = "NCSN", nullable = false)
    private long ncsn;
    @Column(name = "NC_LETTER", nullable = false, length = 2)
    private String ncLetter;
    @Column(name = "LINE_NUMBER", nullable = false)
    private long lineNumber;
    @Column(name = "NC_LETTER_ORD")
    private long ncLetterOrd;
    @Column(name = "INHERENT", length = 1)
    private String inherent;
    @Column(name = "INDUCED", length = 1)
    private String induced;
    @Column(name = "UNKNOWN", length = 1)
    private String unknown;
    @Column(name = "CRITICAL", length = 1)
    private String critical;
    @Column(name = "MAJOR", length = 1)
    private String major;
    @Column(name = "MINOR", length = 1)
    private String minor;
    @Column(name = "COMP_ANALYSIS", length = 1)
    private String compAnalysis;
    @Column(name = "POST_MORTUM_CODE", length = 5)
    private String postMortemCode;
    @Column(name = "FAILURE", length = 1)
    private String failure;
    @Column(name = "ELAPSED_TIME_IN")
    private BigDecimal elapsedTimeIn;
    @Column(name = "ELAPSED_TIME_OUT")
    private BigDecimal elapsedTimeOut;
    @Column(name = "FIELD_A", length = 20)
    private String fieldA;
    @Column(name = "FIELD_B", length = 20)
    private String fieldB;
    @Column(name = "FIELD_C", length = 20)
    private String fieldC;
    @Column(name = "FIELD_D", length = 20)
    private String fieldD;
    @Column(name = "FIELD_E", length = 20)
    private String fieldE;
    @Column(name = "BUSINESS_UNIT", length = 3)
    private String businessUnit;

    //non-db field
    @Transient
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