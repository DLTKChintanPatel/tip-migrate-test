// LINT_TAG 5D275C830794532E8BDCBFB2CBD118A59D044D8A8CBB8073D29B4171C6696E01
package com.tiptech.tipqadatamodel.domain;

public class TcmPwadmin extends DomainBase {

    private String securityGroup;
    private String businessUnit;
    private long conditionalFormattingAllowance;
    private long tcmPwadminPk;
    private String limitChangeInventoryStatusOnly;
    private String allowInventoryRequalification;
    private String allowPreReleaseCheckOut;
    private String allowInventoryItemSplit;

    public TcmPwadmin() {
    }

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getConditionalFormattingAllowance() {
        return conditionalFormattingAllowance;
    }

    public void setConditionalFormattingAllowance(long conditionalFormattingAllowance) {
        this.conditionalFormattingAllowance = conditionalFormattingAllowance;
    }

    public long getTcmPwadminPk() {
        return tcmPwadminPk;
    }

    public void setTcmPwadminPk(long tcmPwadminPk) {
        this.tcmPwadminPk = tcmPwadminPk;
    }

    public String getLimitChangeInventoryStatusOnly() {
        return limitChangeInventoryStatusOnly;
    }

    public void setLimitChangeInventoryStatusOnly(String limitChangeInventoryStatusOnly) {
        this.limitChangeInventoryStatusOnly = limitChangeInventoryStatusOnly;
    }

    public String getAllowInventoryRequalification() {
        return allowInventoryRequalification;
    }

    public void setAllowInventoryRequalification(String allowInventoryRequalification) {
        this.allowInventoryRequalification = allowInventoryRequalification;
    }

    public String getAllowPreReleaseCheckOut() {
        return allowPreReleaseCheckOut;
    }

    public void setAllowPreReleaseCheckOut(String allowPreReleaseCheckOut) {
        this.allowPreReleaseCheckOut = allowPreReleaseCheckOut;
    }

    public String getAllowInventoryItemSplit() {
        return allowInventoryItemSplit;
    }

    public void setAllowInventoryItemSplit(String allowInventoryItemSplit) {
        this.allowInventoryItemSplit = allowInventoryItemSplit;
    }

}
