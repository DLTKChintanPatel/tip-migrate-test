package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class NcCustInterfacePopup {
    private long ncCustInterfacePopupPk;
    private long ncsn;
    private String ncLetter;
    private long lineNumber;
    private Long ncLetterOrd;
    private String businessUnit;
    private long revision;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private String custIntReqAffected;
    private String contractMaterial;
    private String windSweftSurfaceMaterial;
    private String fieldObservable;
    private String fractureCritical;
    private String coordination;
    private String life;
    private String interfac;
    private String afunction;
    private String safety;
    private String endCategory;
    private String classCode;
    private String defectClassCode;
    private String frequency;
    private String fmeaCil;
    private String field1;
    private String field2;

    //Non db field
    private String lineAndLetter;
    private String dateModifiedForReport;
    private String endCategoryDesc;
    private String classCodeDesc;
    private String defectClassCodeDesc;


    public long getNcCustInterfacePopupPk() {
        return ncCustInterfacePopupPk;
    }

    public void setNcCustInterfacePopupPk(long ncCustInterfacePopupPk) {
        this.ncCustInterfacePopupPk = ncCustInterfacePopupPk;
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

    public Long getNcLetterOrd() {
        return ncLetterOrd;
    }

    public void setNcLetterOrd(Long ncLetterOrd) {
        this.ncLetterOrd = ncLetterOrd;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getCustIntReqAffected() {
        return custIntReqAffected;
    }

    public void setCustIntReqAffected(String custIntReqAffected) {
        this.custIntReqAffected = custIntReqAffected;
    }

    public String getContractMaterial() {
        return contractMaterial;
    }

    public void setContractMaterial(String contractMaterial) {
        this.contractMaterial = contractMaterial;
    }

    public String getWindSweftSurfaceMaterial() {
        return windSweftSurfaceMaterial;
    }

    public void setWindSweftSurfaceMaterial(String windSweftSurfaceMaterial) {
        this.windSweftSurfaceMaterial = windSweftSurfaceMaterial;
    }

    public String getFieldObservable() {
        return fieldObservable;
    }

    public void setFieldObservable(String fieldObservable) {
        this.fieldObservable = fieldObservable;
    }

    public String getFractureCritical() {
        return fractureCritical;
    }

    public void setFractureCritical(String fractureCritical) {
        this.fractureCritical = fractureCritical;
    }

    public String getCoordination() {
        return coordination;
    }

    public void setCoordination(String coordination) {
        this.coordination = coordination;
    }

    public String getLife() {
        return life;
    }

    public void setLife(String life) {
        this.life = life;
    }

    public String getInterfac() {
        return interfac;
    }

    public void setInterfac(String interfac) {
        this.interfac = interfac;
    }

    public String getAfunction() {
        return afunction;
    }

    public void setAfunction(String afunction) {
        this.afunction = afunction;
    }

    public String getSafety() {
        return safety;
    }

    public void setSafety(String safety) {
        this.safety = safety;
    }

    public String getEndCategory() {
        return endCategory;
    }

    public void setEndCategory(String endCategory) {
        this.endCategory = endCategory;
    }

    public String getClassCode() {
        return classCode;
    }

    public void setClassCode(String classCode) {
        this.classCode = classCode;
    }

    public String getDefectClassCode() {
        return defectClassCode;
    }

    public void setDefectClassCode(String defectClassCode) {
        this.defectClassCode = defectClassCode;
    }

    public String getFrequency() {
        return frequency;
    }

    public void setFrequency(String frequency) {
        this.frequency = frequency;
    }

    public String getFmeaCil() {
        return fmeaCil;
    }

    public void setFmeaCil(String fmeaCil) {
        this.fmeaCil = fmeaCil;
    }

    public String getField1() {
        return field1;
    }

    public void setField1(String field1) {
        this.field1 = field1;
    }

    public String getField2() {
        return field2;
    }

    public void setField2(String field2) {
        this.field2 = field2;
    }

    public String getLineAndLetter() {
        return lineAndLetter;
    }

    public void setLineAndLetter(String lineAndLetter) {
        this.lineAndLetter = lineAndLetter;
    }

    public String getDateModifiedForReport() {
        return dateModifiedForReport;
    }

    public void setDateModifiedForReport(String dateModifiedForReport) {
        this.dateModifiedForReport = dateModifiedForReport;
    }

    public String getEndCategoryDesc() {
        return endCategoryDesc;
    }

    public void setEndCategoryDesc(String endCategoryDesc) {
        this.endCategoryDesc = endCategoryDesc;
    }

    public String getClassCodeDesc() {
        return classCodeDesc;
    }

    public void setClassCodeDesc(String classCodeDesc) {
        this.classCodeDesc = classCodeDesc;
    }

    public String getDefectClassCodeDesc() {
        return defectClassCodeDesc;
    }

    public void setDefectClassCodeDesc(String defectClassCodeDesc) {
        this.defectClassCodeDesc = defectClassCodeDesc;
    }
}
