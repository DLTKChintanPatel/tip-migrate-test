// LINT_TAG 417F3E285833E67DC57DBFA5801C571A540E4322CB8DC0EB8068F0242F6064EF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author Paul
 */
public class GItemMasterIntControl {

    private long gItemMasterIntControlPk;
    private String partNumber;
    private String businessUnit;
    private String controlType;
    private Long interval;
    private Long warnAt;
    private String lifeLimited;
    private Long lifeLimit;
    private Long lifeLimitWarnAt;

    public long getgItemMasterIntControlPk() {
        return gItemMasterIntControlPk;
    }

    public void setgItemMasterIntControlPk(long gItemMasterIntControlPk) {
        this.gItemMasterIntControlPk = gItemMasterIntControlPk;
    }

    public GItemMasterIntControl() {
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getControlType() {
        return controlType;
    }

    public void setControlType(String controlType) {
        this.controlType = controlType;
    }

    public Long getInterval() {
        return interval;
    }

    public void setInterval(Long interval) {
        this.interval = interval;
    }

    public Long getWarnAt() {
        return warnAt;
    }

    public void setWarnAt(Long warnAt) {
        this.warnAt = warnAt;
    }

    public String getLifeLimited() {
        return lifeLimited;
    }

    public void setLifeLimited(String lifeLimited) {
        this.lifeLimited = lifeLimited;
    }

    public Long getLifeLimit() {
        return lifeLimit;
    }

    public void setLifeLimit(Long lifeLimit) {
        this.lifeLimit = lifeLimit;
    }

    public Long getLifeLimitWarnAt() {
        return lifeLimitWarnAt;
    }

    public void setLifeLimitWarnAt(Long lifeLimitWarnAt) {
        this.lifeLimitWarnAt = lifeLimitWarnAt;
    }

}
