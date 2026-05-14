// LINT_TAG AD41889FA12294FA576EC7BC3D77FC5B7EB3FC5554162276566D8EA263772A1E
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.interfaces.Pwadmin;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "TCM_PWADMIN")
public class TcmPwadmin extends DomainBase implements Pwadmin {

    @Column(name = "SECURITY_GROUP", nullable = false, length = 10)
    private String securityGroup;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "CONDITIONAL_FORMATTING_ALW", nullable = false)
    private long conditionalFormattingAllowance;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "TCM_PWADMIN_PK")
    private long tcmPwadminPk;
    @Column(name = "LIMIT_CHANGE_INV_STAT_ONLY", nullable = false, length = 1)
    private String limitChangeInventoryStatusOnly;
    @Column(name = "ALLOW_INV_REQUALIFICATION", nullable = false, length = 1)
    private String allowInventoryRequalification;
    @Column(name = "ALLOW_PRE_RELEASE_CHECK_OUT", nullable = false, length = 1)
    private String allowPreReleaseCheckOut;
    @Column(name = "ALLOW_INVENTORY_ITEM_SPLIT", nullable = false, length = 1)
    private String allowInventoryItemSplit;
    @Column(name = "ALLOW_TRANS_ALLOC_LAB_WORK", nullable = false, length = 1)
    private String allowTransAllocLabWork;
    @Column(name = "ALLOW_ENTRY_SHELFLIFE_EXPDATE", nullable = false, length = 1)
    private String allowEntryShelflifeExpdate;
    @Column(name = "ALLOW_ENTRY_REM_ROOM_MINS", nullable = false, length = 1)
    private String allowEntryRemRoomMins;
    @Column(name = "ALLOW_ALLOC_MATE_MASS_UPDATE", nullable = false, length = 1)
    private String allowAllocatedMaterialMassUpdate;

    public TcmPwadmin() {
    }

    public void update(String securityGroup, String businessUnit, long conditionalFormattingAllowance, long tcmPwadminPk, String limitChangeInventoryStatusOnly, String allowInventoryRequalification, String allowPreReleaseCheckOut, String allowInventoryItemSplit, String allowTransAllocLabWork, String allowEntryShelflifeExpdate, String allowEntryRemRoomMins, String allowAllocatedMaterialMassUpdate) {
        this.securityGroup = securityGroup;
        this.businessUnit = businessUnit;
        this.conditionalFormattingAllowance = conditionalFormattingAllowance;
        this.tcmPwadminPk = tcmPwadminPk;
        this.limitChangeInventoryStatusOnly = limitChangeInventoryStatusOnly;
        this.allowInventoryRequalification = allowInventoryRequalification;
        this.allowPreReleaseCheckOut = allowPreReleaseCheckOut;
        this.allowInventoryItemSplit = allowInventoryItemSplit;
        this.allowTransAllocLabWork = allowTransAllocLabWork;
        this.allowEntryShelflifeExpdate = allowEntryShelflifeExpdate;
        this.allowEntryRemRoomMins = allowEntryRemRoomMins;
        this.allowAllocatedMaterialMassUpdate = allowAllocatedMaterialMassUpdate;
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

    public String getAllowAllocatedMaterialMassUpdate() {
        return allowAllocatedMaterialMassUpdate;
    }

    public void setAllowAllocatedMaterialMassUpdate(String allowAllocatedMaterialMassUpdate) {
        this.allowAllocatedMaterialMassUpdate = allowAllocatedMaterialMassUpdate;
    }

    public String getParentRecordBusinessUnitKey() {
        return securityGroup + "-" + businessUnit;
    }
}