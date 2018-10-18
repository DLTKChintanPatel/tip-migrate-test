// LINT_TAG 782C218A3B8F1C9A11F403043ACB99DD05FE712311825E19B70ED565005F48C7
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
