// LINT_TAG 276BA1F4EE7DA9B384AF931F4B68EDA90F85A582CF3552EB6F8A9EA9728DDF29
package com.tiptech.tipqaservices.dto;

import java.util.List;

public class LoginIdProjectAllowOrDenyRequestDTO {
    List<String> projects;
    String allowOrDeny;
    private String businessUnit;

    public List<String> getProjects() {
        return projects;
    }

    public void setProjects(List<String> projects) {
        this.projects = projects;
    }

    public String getAllowOrDeny() {
        return allowOrDeny;
    }

    public void setAllowOrDeny(String allowOrDeny) {
        this.allowOrDeny = allowOrDeny;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    
}
