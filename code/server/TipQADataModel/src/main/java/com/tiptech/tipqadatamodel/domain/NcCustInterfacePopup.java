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
@Table(name = "NC_CUST_INTERFACE_POPUP")
public class NcCustInterfacePopup {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "NC_CUST_INTERFACE_POPUP_PK")
    private long ncCustInterfacePopupPk;
    @Column(name = "NCSN", nullable = false)
    private long ncsn;
    @Column(name = "NC_LETTER", nullable = false, length = 2)
    private String ncLetter;
    @Column(name = "LINE_NUMBER", nullable = false)
    private long lineNumber;
    @Column(name = "NC_LETTER_ORD")
    private Long ncLetterOrd;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 8)
    private Date dateModified;
    @Column(name = "CUST_INT_REQ_AFFECTED", length = 3)
    private String custIntReqAffected;
    @Column(name = "CONTRACT_MATERIAL", length = 3)
    private String contractMaterial;
    @Column(name = "WIND_SWEPT_SURFACE_CRITICAL", length = 3)
    private String windSweftSurfaceMaterial;
    @Column(name = "FIELD_OBSERVABLE", length = 3)
    private String fieldObservable;
    @Column(name = "FRACTURE_CRITICAL", length = 3)
    private String fractureCritical;
    @Column(name = "COORDINATION", length = 3)
    private String coordination;
    @Column(name = "LIFE", length = 3)
    private String life;
    @Column(name = "INTERFACE", length = 3)
    private String interfac;
    @Column(name = "AFUNCTION", length = 3)
    private String afunction;
    @Column(name = "SAFETY", length = 3)
    private String safety;
    @Column(name = "END_CATEGORY", length = 8)
    private String endCategory;
    @Column(name = "CLASS_CODE", length = 4)
    private String classCode;
    @Column(name = "DEFECT_CLASS_CODE", length = 4)
    private String defectClassCode;
    @Column(name = "FREQUENCY", length = 4)
    private String frequency;
    @Column(name = "FMEA_CIL", length = 40)
    private String fmeaCil;
    @Column(name = "FIELD_1", length = 40)
    private String field1;
    @Column(name = "FIELD_2", length = 40)
    private String field2;

    //Non db field
    @Transient
    private String lineAndLetter;
    @Transient
    private String dateModifiedForReport;
    @Transient
    private String endCategoryDesc;
    @Transient
    private String classCodeDesc;
    @Transient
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