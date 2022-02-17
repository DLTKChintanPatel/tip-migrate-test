// LINT_TAG DE6D451058CEE664708DCD634D0274788087A4EC219FAE6276ECD6C9D663967B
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
    private String appliesToCm;
    private String appliesToSfe;

    public GCategoryListRequestDTO() {
    }

    public GCategoryListRequestDTO(String category, String categoryDesc, String RStatus, String appliesToCa, String appliesToApq, String appliesToRsk, String appliesToFme, String appliesToCm,String appliesToSfe) {
        this.category = category;
        this.categoryDesc = categoryDesc;
        this.RStatus = RStatus;
        this.appliesToCa = appliesToCa;
        this.appliesToApq = appliesToApq;
        this.appliesToRsk = appliesToRsk;
        this.appliesToFme = appliesToFme;
        this.appliesToCm = appliesToCm;
        this.appliesToSfe = appliesToSfe;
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
