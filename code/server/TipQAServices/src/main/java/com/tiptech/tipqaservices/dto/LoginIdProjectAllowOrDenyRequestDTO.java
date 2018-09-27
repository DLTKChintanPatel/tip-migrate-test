// LINT_TAG 5A29BB9DCB22AC978083B0888EE4108323F74811BF56553B0B5E36B9745FB426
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
