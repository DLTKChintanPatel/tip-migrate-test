package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class NcGenericPop1 extends DomainBase {
    private long ncGenericPop1Pk;
    private long ncsn;
    private String ncLetter;
    private long ncLine;
    private long ncLetterOrd;
    private String businessUnit;
    private String procTest;
    private String paragraph;
    private String envCode;
    private String etm;
    private String refDes;
    private String darNbr;
    private String techIdTest;
    private String procFail;
    private String symptomCode;
    private String systemCorrected;
    private String coatReq;
    private String nextTfr;
    private String techIdFailure;
    private String operIdFailure;
    private String qualIdFailure;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date qualDateFailure;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date operDateFailure;
    private String manufactureCode;
    private String dateCodeOut;
    private String dateCodeIn;
    private String serialNoOut;
    private String serialNoIn;
    private String operIdRemove;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date operDateRemove;
    private String qualIdRemove;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date qualDateRemove;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date testTechDate;
    private String charOper;
    private String refLoc;
    private String operId3;
    private long reworkHrs;
    private long hours1;
    private long hours2;
    private long hours3;

    public long getNcGenericPop1Pk() {
        return ncGenericPop1Pk;
    }

    public void setNcGenericPop1Pk(long ncGenericPop1Pk) {
        this.ncGenericPop1Pk = ncGenericPop1Pk;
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

    public long getNcLine() {
        return ncLine;
    }

    public void setNcLine(long ncLine) {
        this.ncLine = ncLine;
    }

    public long getNcLetterOrd() {
        return ncLetterOrd;
    }

    public void setNcLetterOrd(long ncLetterOrd) {
        this.ncLetterOrd = ncLetterOrd;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getProcTest() {
        return procTest;
    }

    public void setProcTest(String procTest) {
        this.procTest = procTest;
    }

    public String getParagraph() {
        return paragraph;
    }

    public void setParagraph(String paragraph) {
        this.paragraph = paragraph;
    }

    public String getEnvCode() {
        return envCode;
    }

    public void setEnvCode(String envCode) {
        this.envCode = envCode;
    }

    public String getEtm() {
        return etm;
    }

    public void setEtm(String etm) {
        this.etm = etm;
    }

    public String getRefDes() {
        return refDes;
    }

    public void setRefDes(String refDes) {
        this.refDes = refDes;
    }

    public String getDarNbr() {
        return darNbr;
    }

    public void setDarNbr(String darNbr) {
        this.darNbr = darNbr;
    }

    public String getTechIdTest() {
        return techIdTest;
    }

    public void setTechIdTest(String techIdTest) {
        this.techIdTest = techIdTest;
    }

    public String getProcFail() {
        return procFail;
    }

    public void setProcFail(String procFail) {
        this.procFail = procFail;
    }

    public String getSymptomCode() {
        return symptomCode;
    }

    public void setSymptomCode(String symptomCode) {
        this.symptomCode = symptomCode;
    }

    public String getSystemCorrected() {
        return systemCorrected;
    }

    public void setSystemCorrected(String systemCorrected) {
        this.systemCorrected = systemCorrected;
    }

    public String getCoatReq() {
        return coatReq;
    }

    public void setCoatReq(String coatReq) {
        this.coatReq = coatReq;
    }

    public String getNextTfr() {
        return nextTfr;
    }

    public void setNextTfr(String nextTfr) {
        this.nextTfr = nextTfr;
    }

    public String getTechIdFailure() {
        return techIdFailure;
    }

    public void setTechIdFailure(String techIdFailure) {
        this.techIdFailure = techIdFailure;
    }

    public String getOperIdFailure() {
        return operIdFailure;
    }

    public void setOperIdFailure(String operIdFailure) {
        this.operIdFailure = operIdFailure;
    }

    public String getQualIdFailure() {
        return qualIdFailure;
    }

    public void setQualIdFailure(String qualIdFailure) {
        this.qualIdFailure = qualIdFailure;
    }

    public Date getQualDateFailure() {
        return qualDateFailure;
    }

    public void setQualDateFailure(Date qualDateFailure) {
        this.qualDateFailure = qualDateFailure;
    }

    public Date getOperDateFailure() {
        return operDateFailure;
    }

    public void setOperDateFailure(Date operDateFailure) {
        this.operDateFailure = operDateFailure;
    }

    public String getManufactureCode() {
        return manufactureCode;
    }

    public void setManufactureCode(String manufactureCode) {
        this.manufactureCode = manufactureCode;
    }

    public String getDateCodeOut() {
        return dateCodeOut;
    }

    public void setDateCodeOut(String dateCodeOut) {
        this.dateCodeOut = dateCodeOut;
    }

    public String getDateCodeIn() {
        return dateCodeIn;
    }

    public void setDateCodeIn(String dateCodeIn) {
        this.dateCodeIn = dateCodeIn;
    }

    public String getSerialNoOut() {
        return serialNoOut;
    }

    public void setSerialNoOut(String serialNoOut) {
        this.serialNoOut = serialNoOut;
    }

    public String getSerialNoIn() {
        return serialNoIn;
    }

    public void setSerialNoIn(String serialNoIn) {
        this.serialNoIn = serialNoIn;
    }

    public String getOperIdRemove() {
        return operIdRemove;
    }

    public void setOperIdRemove(String operIdRemove) {
        this.operIdRemove = operIdRemove;
    }

    public Date getOperDateRemove() {
        return operDateRemove;
    }

    public void setOperDateRemove(Date operDateRemove) {
        this.operDateRemove = operDateRemove;
    }

    public String getQualIdRemove() {
        return qualIdRemove;
    }

    public void setQualIdRemove(String qualIdRemove) {
        this.qualIdRemove = qualIdRemove;
    }

    public Date getQualDateRemove() {
        return qualDateRemove;
    }

    public void setQualDateRemove(Date qualDateRemove) {
        this.qualDateRemove = qualDateRemove;
    }

    public Date getTestTechDate() {
        return testTechDate;
    }

    public void setTestTechDate(Date testTechDate) {
        this.testTechDate = testTechDate;
    }

    public String getCharOper() {
        return charOper;
    }

    public void setCharOper(String charOper) {
        this.charOper = charOper;
    }

    public String getRefLoc() {
        return refLoc;
    }

    public void setRefLoc(String refLoc) {
        this.refLoc = refLoc;
    }

    public String getOperId3() {
        return operId3;
    }

    public void setOperId3(String operId3) {
        this.operId3 = operId3;
    }

    public long getReworkHrs() {
        return reworkHrs;
    }

    public void setReworkHrs(long reworkHrs) {
        this.reworkHrs = reworkHrs;
    }

    public long getHours1() {
        return hours1;
    }

    public void setHours1(long hours1) {
        this.hours1 = hours1;
    }

    public long getHours2() {
        return hours2;
    }

    public void setHours2(long hours2) {
        this.hours2 = hours2;
    }

    public long getHours3() {
        return hours3;
    }

    public void setHours3(long hours3) {
        this.hours3 = hours3;
    }
}
