// LINT_TAG AB41B4C458E9D8370214868B131A67E9BBB535E91AFE7147134BFFC2C3C815D6
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class IpResultToolUsageDTO {
    private long critsn;
    private String critCode;
    private String critDesc;
    private String assetNum;
    private String assetDesc;
    private Date dateRecorded;
    private String firstName;
    private String lastName;
    private Date dateLastCalibrated;
    private Long calSeqNum;
    private Date calDueDate;

    public long getCritsn() {
        return critsn;
    }

    public void setCritsn(long critsn) {
        this.critsn = critsn;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public String getCritDesc() {
        return critDesc;
    }

    public void setCritDesc(String critDesc) {
        this.critDesc = critDesc;
    }

    public String getAssetNum() {
        return assetNum;
    }

    public void setAssetNum(String assetNum) {
        this.assetNum = assetNum;
    }

    public String getAssetDesc() {
        return assetDesc;
    }

    public void setAssetDesc(String assetDesc) {
        this.assetDesc = assetDesc;
    }

    public Date getDateRecorded() {
        return dateRecorded;
    }

    public void setDateRecorded(Date dateRecorded) {
        this.dateRecorded = dateRecorded;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public Date getDateLastCalibrated() {
        return dateLastCalibrated;
    }

    public void setDateLastCalibrated(Date dateLastCalibrated) {
        this.dateLastCalibrated = dateLastCalibrated;
    }

    public Long getCalSeqNum() {
        return calSeqNum;
    }

    public void setCalSeqNum(Long calSeqNum) {
        this.calSeqNum = calSeqNum;
    }

    public Date getCalDueDate() {
        return calDueDate;
    }

    public void setCalDueDate(Date calDueDate) {
        this.calDueDate = calDueDate;
    }
}
