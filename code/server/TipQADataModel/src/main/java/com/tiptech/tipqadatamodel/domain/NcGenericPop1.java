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
@Table(name = "NC_GENERIC_POP1")
public class NcGenericPop1 extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "NC_GENERIC_POP1_PK")
    private long ncGenericPop1Pk;
    @Column(name = "NCSN", nullable = false)
    private long ncsn;
    @Column(name = "NC_LETTER", length = 2)
    private String ncLetter;
    @Column(name = "NC_LINE")
    private long ncLine;
    @Column(name = "NC_LETTER_ORD")
    private long ncLetterOrd;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "PROCEDURE_TEST", length = 15)
    private String procTest;
    @Column(name = "PARAGRAPH", length = 10)
    private String paragraph;
    @Column(name = "ENVIRONMENT_CODE", length = 2)
    private String envCode;
    @Column(name = "ETM", length = 7)
    private String etm;
    @Column(name = "REF_DES", length = 10)
    private String refDes;
    @Column(name = "DAR_NBR", length = 7)
    private String darNbr;
    @Column(name = "TECH_ID_TEST", length = 8)
    private String techIdTest;
    @Column(name = "PROCEDURE_FAIL", length = 15)
    private String procFail;
    @Column(name = "SYMPTOM_CODE", length = 2)
    private String symptomCode;
    @Column(name = "SYSTEM_CORRECTED", length = 1)
    private String systemCorrected;
    @Column(name = "COAT_REQUIRED", length = 1)
    private String coatReq;
    @Column(name = "NEXT_TFR", length = 10)
    private String nextTfr;
    @Column(name = "TECH_ID_FAILURE", length = 8)
    private String techIdFailure;
    @Column(name = "OPER_ID_FAILURE", length = 8)
    private String operIdFailure;
    @Column(name = "QUAL_ID_FAILURE", length = 8)
    private String qualIdFailure;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "QUAL_DATE_FAILURE", length = 7)
    private Date qualDateFailure;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "OPER_DATE_FAILURE", length = 7)
    private Date operDateFailure;
    @Column(name = "MANUFACTURE_CODE", length = 10)
    private String manufactureCode;
    @Column(name = "DATE_CODE_OUT", length = 8)
    private String dateCodeOut;
    @Column(name = "DATE_CODE_IN", length = 8)
    private String dateCodeIn;
    @Column(name = "SERIAL_NO_OUT", length = 40)
    private String serialNoOut;
    @Column(name = "SERIAL_NO_IN", length = 40)
    private String serialNoIn;
    @Column(name = "OPER_ID_REMOVE", length = 8)
    private String operIdRemove;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "OPER_DATE_REMOVE", length = 7)
    private Date operDateRemove;
    @Column(name = "QUAL_ID_REMOVE", length = 8)
    private String qualIdRemove;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "QUAL_DATE_REMOVE", length = 7)
    private Date qualDateRemove;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "TEST_TECH_DATE", length = 7)
    private Date testTechDate;
    @Column(name = "CHAR_OPER", length = 15)
    private String charOper;
    @Column(name = "REF_LOC", length = 15)
    private String refLoc;
    @Column(name = "OPER_ID_3", length = 8)
    private String operId3;
    @Column(name = "REWORK_HRS")
    private long reworkHrs;
    @Column(name = "HOURS_1")
    private long hours1;
    @Column(name = "HOURS_2")
    private long hours2;
    @Column(name = "HOURS_3")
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