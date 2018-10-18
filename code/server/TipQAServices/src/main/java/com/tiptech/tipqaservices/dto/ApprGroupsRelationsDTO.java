// LINT_TAG 31941E384F05892039590FADE239F15C5FD356EDD2AA056D5FDC5B460B7217EF
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Paul
 */
public class ApprGroupsRelationsDTO {

    private String loginid;
    private String appliesToApprovals;
    private String useAsEscalation;
    private String useAsPrimary;

    public ApprGroupsRelationsDTO() {
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getAppliesToApprovals() {
        return appliesToApprovals;
    }

    public void setAppliesToApprovals(String appliesToApprovals) {
        this.appliesToApprovals = appliesToApprovals;
    }

    public String getUseAsEscalation() {
        return useAsEscalation;
    }

    public void setUseAsEscalation(String useAsEscalation) {
        this.useAsEscalation = useAsEscalation;
    }

    public String getUseAsPrimary() {
        return useAsPrimary;
    }

    public void setUseAsPrimary(String useAsPrimary) {
        this.useAsPrimary = useAsPrimary;
    }

}
