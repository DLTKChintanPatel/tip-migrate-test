// LINT_TAG AA965BCC451B5154E5F04FC2A6E814DEE786CA0467DD070B291FB07220FA50
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class GCategoryListRequestDTO extends BaseRequestDTO {
    private String category;
    private String categoryDesc;
    @JsonProperty("RStatus")
    private String RStatus;
    private String appliesToCa;
    private String appliesToApq;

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
