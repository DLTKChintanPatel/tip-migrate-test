// LINT_TAG D5B4DE68CF882C2A8F57960C05DEBD995D8BA344C4E91796A5737C10D1178C41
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
