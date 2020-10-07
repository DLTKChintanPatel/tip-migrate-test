// LINT_TAG B8B88DF6C02554142C121FDB6A07FD81D8C116F015A44E1EAF839F4B1BFED13
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class GCategoryListRequestDTO extends BaseRequestDTO {
    private String category;
    private String categoryDesc;
    @JsonProperty("RStatus")
    private String RStatus;
    private String appliesToCa;
    private String appliesToApq;

    public GCategoryListRequestDTO() {
    }

    public GCategoryListRequestDTO(String category, String categoryDesc, String RStatus, String appliesToCa, String appliesToApq) {
        this.category = category;
        this.categoryDesc = categoryDesc;
        this.RStatus = RStatus;
        this.appliesToCa = appliesToCa;
        this.appliesToApq = appliesToApq;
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
}
