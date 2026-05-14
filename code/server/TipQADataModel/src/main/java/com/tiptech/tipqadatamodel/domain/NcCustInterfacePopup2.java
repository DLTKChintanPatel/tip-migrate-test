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
@Table(name = "NC_CUST_INTERFACE_POPUP2")
public class NcCustInterfacePopup2 extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "NC_CUST_INTERFACE_POPUP2_PK")
    private long ncCustInterfacePopup2Pk;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "CLASS_CHARACTERISTICS", length = 40)
    private String classCharacteristics;
    @Column(name = "CLASS_CODE", length = 10)
    private String classCode;
    @Column(name = "CLIFS_AFFECTED", length = 3)
    private String clifsAffected;
    @Column(name = "CLIFS_CODE", length = 10)
    private String clifscode;
    @Column(name = "CONTRACT_MATERIAL", length = 3)
    private String contractMaterial;
    @Column(name = "CONTRACT_TYPE", length = 40)
    private String contractType;
    @Column(name = "CUST_INT_REQ_AFFECTED", length = 3)
    private String custIntReqAffected;
    @Column(name = "CUST_INT_REQUIRED", length = 3)
    private String custIntRequired;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 8)
    private Date dateModified;
    @Column(name = "END_CATEGORY", length = 10)
    private String endCategory;
    @Column(name = "FIELD_1", length = 40)
    private String customField1;
    @Column(name = "FIELD_2", length = 40)
    private String customField2;
    @Column(name = "FIELD_3", length = 40)
    private String customField3;
    @Column(name = "FIELD_4", length = 40)
    private String customField4;
    @Column(name = "FIELD_OBSERVABLE", length = 3)
    private String fieldObservable;
    @Column(name = "FMEA_CIL", length = 40)
    private String fmeaCil;
    @Column(name = "FRACTURE_AFFECTED", length = 3)
    private String fractureAffected;
    @Column(name = "FRACTURE_CRITICAL_PART", length = 3)
    private String fractureCriticalPart;
    @Column(name = "FREQUENCY", length = 4)
    private String frequency;
    @Column(name = "LINE_NUMBER", nullable = false)
    private long lineNumber;
    @Column(name = "NC_LETTER", nullable = false, length = 2)
    private String ncLetter;
    @Column(name = "NC_LETTER_ORD")
    private Long ncLetterOrd;
    @Column(name = "NCSN", nullable = false)
    private long ncsn;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @Column(name = "WIND_SWEPT_SURFACE_CRITICAL", length = 3)
    private String windSweptSurfaceCritical;

    // non-DB property
    @Transient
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