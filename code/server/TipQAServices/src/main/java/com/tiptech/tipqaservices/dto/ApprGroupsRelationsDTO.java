// LINT_TAG 99ACA9FBC5CB6D092CBE74E643988A83994FB04F7ABA79CED5C29B3D8975F0BE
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
