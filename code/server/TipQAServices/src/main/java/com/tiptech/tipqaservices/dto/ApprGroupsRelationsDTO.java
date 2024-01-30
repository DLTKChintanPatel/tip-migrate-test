// LINT_TAG B61D30FB0F7C56F50E3AF0E634944E30DC8FCBBC35AC980C095D829A1C5805AC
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
