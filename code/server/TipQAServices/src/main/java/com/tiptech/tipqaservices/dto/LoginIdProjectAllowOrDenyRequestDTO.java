// LINT_TAG 3F06FD0A13C0BE73A96B46ED307A4593E5F039E8F0468A34B6ED1AED84AAF7B3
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
