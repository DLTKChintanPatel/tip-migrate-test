// LINT_TAG 2ABD293D221AE11B84B29EF8030C927C9086577DA6FB751ADBADF5C7FBB42705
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
