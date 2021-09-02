// LINT_TAG 32662C746772273CBA1BB49D542E386857D072604B6191E7855AE6A4CECB6125
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;


public class GCategory extends DomainBase {
    private String category;
    private String categoryDesc;
    @JsonProperty("RStatus")
    private String RStatus;
    private String businessUnit;
    private long GCategoryPk;
    private String revisedBy;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateRevised;
    private String appliesToCa;
    private String appliesToApq;
    private String appliesToFme;
    private String appliesToRsk;

    public GCategory() {
    }

    public GCategory(long gCategoryPk, String gCategory, String gCategoryDesc, String RStatus, String businessUnit) {
        this.GCategoryPk = gCategoryPk;
        this.category = gCategory;
        this.categoryDesc = gCategoryDesc;
        this.RStatus = RStatus;
        this.businessUnit = businessUnit;
    }


    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getCategoryDesc() {
        return categoryDesc;
    }

    public void setCategoryDesc(String categoryDesc) {
        this.categoryDesc = categoryDesc;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getGCategoryPk() {
        return GCategoryPk;
    }

    public void setGCategoryPk(long GCategoryPk) {
        this.GCategoryPk = GCategoryPk;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getAppliesToCa() {
        return appliesToCa;
    }

    public void setAppliesToCa(String appliesToCa) {
        this.appliesToCa = appliesToCa;
    }

    public String getAppliesToApq() {
        return appliesToApq;
    }

    public void setAppliesToApq(String appliesToApq) {
        this.appliesToApq = appliesToApq;
    }

    public String getAppliesToFme() {
        return appliesToFme;
    }

    public void setAppliesToFme(String appliesToFme) {
        this.appliesToFme = appliesToFme;
    }

    public String getAppliesToRsk() {
        return appliesToRsk;
    }

    public void setAppliesToRsk(String appliesToRsk) {
        this.appliesToRsk = appliesToRsk;
    }
}