// LINT_TAG B874A4C984559E9434B348D625EDD8E34F2F598000F38954EF00B23276CD5F64
package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author Paul
 */
public class AcSecurityGroupExt {

    private long acSecurityGroupPk;
    private String performSkillOverride;
    // one-to-one
    private AcSecurityGroup acSecurityGroup;

    public AcSecurityGroupExt() {
        this.performSkillOverride = "F";
    }

    public long getAcSecurityGroupPk() {
        return acSecurityGroupPk;
    }

    public void setAcSecurityGroupPk(long acSecurityGroupPk) {
        this.acSecurityGroupPk = acSecurityGroupPk;
    }

    public String getPerformSkillOverride() {
        return performSkillOverride;
    }

    public void setPerformSkillOverride(String performSkillOverride) {
        this.performSkillOverride = performSkillOverride;
    }

    public AcSecurityGroup getAcSecurityGroup() {
        return acSecurityGroup;
    }

    public void setAcSecurityGroup(AcSecurityGroup acSecurityGroup) {
        this.acSecurityGroup = acSecurityGroup;
    }

}
