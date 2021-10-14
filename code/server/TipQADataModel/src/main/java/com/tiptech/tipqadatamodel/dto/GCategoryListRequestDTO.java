// LINT_TAG D96EE98DE88409D7C2D8B089621FBA6A16807CAC5A6C5D277F24E85B2F4760CD
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class GCategoryListRequestDTO extends BaseRequestDTO {
    private String category;
    private String categoryDesc;
    @JsonProperty("RStatus")
    private String RStatus;
    private String appliesToCa;
    private String appliesToApq;
    private String appliesToRsk;
    private String appliesToFme;

    public GCategoryListRequestDTO() {
    }

    public GCategoryListRequestDTO(String category, String categoryDesc, String RStatus, String appliesToCa, String appliesToApq, String appliesToRsk, String appliesToFme) {
        this.category = category;
        this.categoryDesc = categoryDesc;
        this.RStatus = RStatus;
        this.appliesToCa = appliesToCa;
        this.appliesToApq = appliesToApq;
        this.appliesToRsk = appliesToRsk;
        this.appliesToFme = appliesToFme;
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

    public String getAppliesToRsk() {
        return appliesToRsk;
    }

    public void setAppliesToRsk(String appliesToRsk) {
        this.appliesToRsk = appliesToRsk;
    }

    public String getAppliesToFme() {
        return appliesToFme;
    }

    public void setAppliesToFme(String appliesToFme) {
        this.appliesToFme = appliesToFme;
    }
}
