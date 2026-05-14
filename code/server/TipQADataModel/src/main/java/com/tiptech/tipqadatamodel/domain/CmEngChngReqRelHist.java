// LINT_TAG 67D87AAF03F59F204296EB0400F642A7905FDDDF95D639EFA38F1EE454E9084D
package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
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
@Table(name = "CM_ENG_CHNG_REQ_REL_HIST")
public class CmEngChngReqRelHist extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CM_ENG_CHNG_REQ_REL_HIST_PK")
    private long cmEngChngReqRelHistPk;
    @Column(name = "CM_ENG_CHNG_REQ_REL_PK", nullable = false)
    private long cmEngChngReqRelPk;
    @Column(name = "CMSN", nullable = false)
    private long cmsn;
    @Column(name = "OLD_REV", length = 20)
    private String oldRev;
    @Column(name = "NEW_REV", length = 20)
    private String newRev;
    @Column(name = "PART_NUMBER", length = 50)
    private String partNumber;
    @Column(name = "DM_NUM")
    private Long dmNum;
    @Column(name = "DOC_REV", length = 5)
    private String docRev;
    @Column(name = "DM_CATEGORY_CODE", length = 30)
    private String dmCategoryCode;
    @Column(name = "NC_NUM", length = 10)
    private String ncNum;
    @Column(name = "CH_NUM", length = 10)
    private String chNum;
    @Column(name = "CA_NUM", length = 10)
    private String caNum;
    @Column(name = "CM_NUM", length = 12)
    private String cmNum;
    @Column(name = "CHANGE_CLASSIFICATION", length = 20)
    private String changeClassification;
    @Column(name = "CHANGE_DISPOSITION", length = 20)
    private String changeDisposition;
    @Column(name = "CHANGE_EFFECTIVITY", length = 100)
    private String changeEffectivity;
    @Column(name = "CATEGORY", length = 30)
    private String category;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Column(name = "DM_STATUS", length = 3)
    private String dmStatus;

    public CmEngChngReqRelHist() {
    }

    public long getCmEngChngReqRelHistPk() {
        return cmEngChngReqRelHistPk;
    }

    public void setCmEngChngReqRelHistPk(long cmEngChngReqRelHistPk) {
        this.cmEngChngReqRelHistPk = cmEngChngReqRelHistPk;
    }

    public long getCmEngChngReqRelPk() {
        return cmEngChngReqRelPk;
    }

    public void setCmEngChngReqRelPk(long cmEngChngReqRelPk) {
        this.cmEngChngReqRelPk = cmEngChngReqRelPk;
    }

    public long getCmsn() {
        return cmsn;
    }

    public void setCmsn(long cmsn) {
        this.cmsn = cmsn;
    }

    public String getOldRev() {
        return oldRev;
    }

    public void setOldRev(String oldRev) {
        this.oldRev = oldRev;
    }

    public String getNewRev() {
        return newRev;
    }

    public void setNewRev(String newRev) {
        this.newRev = newRev;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public Long getDmNum() {
        return dmNum;
    }

    public void setDmNum(Long dmNum) {
        this.dmNum = dmNum;
    }

    public String getDocRev() {
        return docRev;
    }

    public void setDocRev(String docRev) {
        this.docRev = docRev;
    }

    public String getDmCategoryCode() {
        return dmCategoryCode;
    }

    public void setDmCategoryCode(String dmCategoryCode) {
        this.dmCategoryCode = dmCategoryCode;
    }

    public String getNcNum() {
        return ncNum;
    }

    public void setNcNum(String ncNum) {
        this.ncNum = ncNum;
    }

    public String getChNum() {
        return chNum;
    }

    public void setChNum(String chNum) {
        this.chNum = chNum;
    }

    public String getCaNum() {
        return caNum;
    }

    public void setCaNum(String caNum) {
        this.caNum = caNum;
    }

    public String getCmNum() {
        return cmNum;
    }

    public void setCmNum(String cmNum) {
        this.cmNum = cmNum;
    }

    public String getChangeClassification() {
        return changeClassification;
    }

    public void setChangeClassification(String changeClassification) {
        this.changeClassification = changeClassification;
    }

    public String getChangeDisposition() {
        return changeDisposition;
    }

    public void setChangeDisposition(String changeDisposition) {
        this.changeDisposition = changeDisposition;
    }

    public String getChangeEffectivity() {
        return changeEffectivity;
    }

    public void setChangeEffectivity(String changeEffectivity) {
        this.changeEffectivity = changeEffectivity;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getDmStatus() {
        return dmStatus;
    }

    public void setDmStatus(String dmStatus) {
        this.dmStatus = dmStatus;
    }
}