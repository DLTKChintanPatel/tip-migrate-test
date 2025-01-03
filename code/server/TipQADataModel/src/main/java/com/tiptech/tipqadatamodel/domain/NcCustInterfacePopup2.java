package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;
import java.util.Date;

public class NcCustInterfacePopup2 extends DomainBase {
    private long ncCustInterfacePopup2Pk;
    private String businessUnit;
    private String classCharacteristics;
    private String classCode;
    private String clifsAffected;
    private String clifscode;
    private String contractMaterial;
    private String contractType;
    private String custIntReqAffected;
    private String custIntRequired;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private String endCategory;
    private String customField1;
    private String customField2;
    private String customField3;
    private String customField4;
    private String fieldObservable;
    private String fmeaCil;
    private String fractureAffected;
    private String fractureCriticalPart;
    private String frequency;
    private long lineNumber;
    private String ncLetter;
    private Long ncLetterOrd;
    private long ncsn;
    private long revision;
    private String whoModified;
    private String windSweptSurfaceCritical;

    // non-DB property
    private String letterAndLine;

    public NcCustInterfacePopup2() {}

    public long getNcCustInterfacePopup2Pk() {
        return ncCustInterfacePopup2Pk;
    }

    public void setNcCustInterfacePopup2Pk(long ncCustInterfacePopup2Pk) {
        this.ncCustInterfacePopup2Pk = ncCustInterfacePopup2Pk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getClassCharacteristics() {
        return classCharacteristics;
    }

    public void setClassCharacteristics(String classCharacteristics) {
        this.classCharacteristics = classCharacteristics;
    }

    public String getClassCode() {
        return classCode;
    }

    public void setClassCode(String classCode) {
        this.classCode = classCode;
    }

    public String getClifsAffected() {
        return clifsAffected;
    }

    public void setClifsAffected(String clifsAffected) {
        this.clifsAffected = clifsAffected;
    }

    public String getClifscode() {
        return clifscode;
    }

    public void setClifscode(String clifscode) {
        this.clifscode = clifscode;
    }

    public String getContractMaterial() {
        return contractMaterial;
    }

    public void setContractMaterial(String contractMaterial) {
        this.contractMaterial = contractMaterial;
    }

    public String getContractType() {
        return contractType;
    }

    public void setContractType(String contractType) {
        this.contractType = contractType;
    }

    public String getCustIntReqAffected() {
        return custIntReqAffected;
    }

    public void setCustIntReqAffected(String custIntReqAffected) {
        this.custIntReqAffected = custIntReqAffected;
    }

    public String getCustIntRequired() {
        return custIntRequired;
    }

    public void setCustIntRequired(String custIntRequired) {
        this.custIntRequired = custIntRequired;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getEndCategory() {
        return endCategory;
    }

    public void setEndCategory(String endCategory) {
        this.endCategory = endCategory;
    }

    public String getCustomField1() {
        return customField1;
    }

    public void setCustomField1(String customField1) {
        this.customField1 = customField1;
    }

    public String getCustomField2() {
        return customField2;
    }

    public void setCustomField2(String customField2) {
        this.customField2 = customField2;
    }

    public String getCustomField3() {
        return customField3;
    }

    public void setCustomField3(String customField3) {
        this.customField3 = customField3;
    }

    public String getCustomField4() {
        return customField4;
    }

    public void setCustomField4(String customField4) {
        this.customField4 = customField4;
    }

    public String getFieldObservable() {
        return fieldObservable;
    }

    public void setFieldObservable(String fieldObservable) {
        this.fieldObservable = fieldObservable;
    }

    public String getFmeaCil() {
        return fmeaCil;
    }

    public void setFmeaCil(String fmeaCil) {
        this.fmeaCil = fmeaCil;
    }

    public String getFractureAffected() {
        return fractureAffected;
    }

    public void setFractureAffected(String fractureAffected) {
        this.fractureAffected = fractureAffected;
    }

    public String getFractureCriticalPart() {
        return fractureCriticalPart;
    }

    public void setFractureCriticalPart(String fractureCriticalPart) {
        this.fractureCriticalPart = fractureCriticalPart;
    }

    public String getFrequency() {
        return frequency;
    }

    public void setFrequency(String frequency) {
        this.frequency = frequency;
    }

    public long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public Long getNcLetterOrd() {
        return ncLetterOrd;
    }

    public void setNcLetterOrd(Long ncLetterOrd) {
        this.ncLetterOrd = ncLetterOrd;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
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

    public String getWindSweptSurfaceCritical() {
        return windSweptSurfaceCritical;
    }

    public void setWindSweptSurfaceCritical(String windSweptSurfaceCritical) {
        this.windSweptSurfaceCritical = windSweptSurfaceCritical;
    }

    public String getLetterAndLine() {
        return letterAndLine;
    }

    public void setLetterAndLine(String letterAndLine) {
        this.letterAndLine = letterAndLine;
    }
}