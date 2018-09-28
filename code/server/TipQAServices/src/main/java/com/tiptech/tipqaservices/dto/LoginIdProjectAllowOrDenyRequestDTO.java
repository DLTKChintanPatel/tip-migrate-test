// LINT_TAG 9401B6ADFD9983521857135056061F6C1B8D3A527BDF2317C24BB3BFF6FA4837
package com.tiptech.tipqaservices.dto;

import java.util.List;

public class LoginIdProjectAllowOrDenyRequestDTO {
    List<String> projects;
    String allowOrDeny;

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
}
