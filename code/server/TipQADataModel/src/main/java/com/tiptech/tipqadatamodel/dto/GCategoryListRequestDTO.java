// LINT_TAG 5B1E05DAD2B1C9761CA7856D2BE10ABBE886C9A24541A6C7496BD4A59444F531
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
