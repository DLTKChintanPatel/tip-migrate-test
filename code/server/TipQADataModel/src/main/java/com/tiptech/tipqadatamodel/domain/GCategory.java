// LINT_TAG D3F88F76EF5C81C93BC5065B5CAAEE4C4A119391BA75A3097A9B6C9D73F49108
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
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
@Table(name = "G_CATEGORY")
public class GCategory extends DomainBase {
    @Column(name = "CATEGORY", nullable = false, length = 5)
    private String category;
    @Column(name = "CATEGORY_DESC", length = 40)
    private String categoryDesc;
    @JsonProperty("RStatus")
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_CATEGORY_PK")
    private long GCategoryPk;
    @Column(name = "REVISED_BY", length = 8)
    private String revisedBy;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "DATE_REVISED", length = 7)
    private Date dateRevised;
    @Column(name = "APPLIES_TO_CA", nullable = false, length = 1)
    private String appliesToCa;
    @Column(name = "APPLIES_TO_APQ", nullable = false, length = 1)
    private String appliesToApq;
    @Column(name = "APPLIES_TO_FME", nullable = false, length = 1)
    private String appliesToFme;
    @Column(name = "APPLIES_TO_RSK", nullable = false, length = 1)
    private String appliesToRsk;
    @Column(name = "APPLIES_TO_CM", nullable = false, length = 1)
    private String appliesToCm;
    @Column(name = "APPLIES_TO_SFE", nullable = false, length = 1)
    private String appliesToSfe;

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

    public String getAppliesToCm() {
        return appliesToCm;
    }

    public void setAppliesToCm(String appliesToCm) {
        this.appliesToCm = appliesToCm;
    }

    public String getAppliesToSfe() {
        return appliesToSfe;
    }

    public void setAppliesToSfe(String appliesToSfe) {
        this.appliesToSfe = appliesToSfe;
    }
}