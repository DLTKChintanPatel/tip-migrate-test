// LINT_TAG CC5C8676E46DEE30187C7D74986A84DDB95126D154E9D49318EC81E30EC0CA24
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.interfaces.Pwadmin;

public class TcmPwadmin extends DomainBase implements Pwadmin {

    private String securityGroup;
    private String businessUnit;
    private long conditionalFormattingAllowance;
    private long tcmPwadminPk;
    private String limitChangeInventoryStatusOnly;
    private String allowInventoryRequalification;
    private String allowPreReleaseCheckOut;
    private String allowInventoryItemSplit;
    private String allowTransAllocLabWork;
    private String allowEntryShelflifeExpdate;
    private String allowEntryRemRoomMins;

    public TcmPwadmin() {
    }

    public void update(String securityGroup, String businessUnit, long conditionalFormattingAllowance, long tcmPwadminPk, String limitChangeInventoryStatusOnly, String allowInventoryRequalification, String allowPreReleaseCheckOut, String allowInventoryItemSplit) {
        this.securityGroup = securityGroup;
        this.businessUnit = businessUnit;
        this.conditionalFormattingAllowance = conditionalFormattingAllowance;
        this.tcmPwadminPk = tcmPwadminPk;
        this.limitChangeInventoryStatusOnly = limitChangeInventoryStatusOnly;
        this.allowInventoryRequalification = allowInventoryRequalification;
        this.allowPreReleaseCheckOut = allowPreReleaseCheckOut;
        this.allowInventoryItemSplit = allowInventoryItemSplit;
//        this.allowTransAllocLabWork = allowTransAllocLabWork;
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

    public String getAllowTransAllocLabWork() {
        return allowTransAllocLabWork;
    }

    public void setAllowTransAllocLabWork(String allowTransAllocLabWork) {
        this.allowTransAllocLabWork = allowTransAllocLabWork;
    }

    public String getAllowEntryShelflifeExpdate() {
        return allowEntryShelflifeExpdate;
    }

    public void setAllowEntryShelflifeExpdate(String allowEntryShelflifeExpdate) {
        this.allowEntryShelflifeExpdate = allowEntryShelflifeExpdate;
    }

    public String getAllowEntryRemRoomMins() {
        return allowEntryRemRoomMins;
    }

    public void setAllowEntryRemRoomMins(String allowEntryRemRoomMins) {
        this.allowEntryRemRoomMins = allowEntryRemRoomMins;
    }

  
    
    

}
