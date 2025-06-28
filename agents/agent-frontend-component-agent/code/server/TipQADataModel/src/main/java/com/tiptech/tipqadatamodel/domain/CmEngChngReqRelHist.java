// LINT_TAG 67D87AAF03F59F204296EB0400F642A7905FDDDF95D639EFA38F1EE454E9084D
package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class CmEngChngReqRelHist extends DomainBase {
    private long cmEngChngReqRelHistPk;
    private long cmEngChngReqRelPk;
    private long cmsn;
    private String oldRev;
    private String newRev;
    private String partNumber;
    private Long dmNum;
    private String docRev;
    private String dmCategoryCode;
    private String ncNum;
    private String chNum;
    private String caNum;
    private String cmNum;
    private String changeClassification;
    private String changeDisposition;
    private String changeEffectivity;
    private String category;
    private String businessUnit;
    private String whoModified;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateModified;
    private long revision;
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
