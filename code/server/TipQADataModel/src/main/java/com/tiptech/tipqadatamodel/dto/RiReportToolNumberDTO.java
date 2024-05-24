// LINT_TAG 7CED4B4690C3AC0452D22D78EC8D152B7DE0C0FAE5BA22944B72DF522CCFB606
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

public class RiReportToolNumberDTO {

    private String critCode;
    private String critDesc;
    private String assetNum;
    private String assetDesc;
    private Date dateUsed;
    private String firstName;
    private String lastName;
    private String usedBy;
    private Date lastCalibrationDate;
    private Date nextCalibrationDate;
    private Long calibrationSeqNum;

    public RiReportToolNumberDTO() {
    }

    public RiReportToolNumberDTO(Object[] item) {
        int i = 0;
        this.critCode = (String) item[i++];
        this.critDesc = (String) item[i++];
        if (this.critDesc == null) {
            this.critDesc = (String) item[i];
        }
        ++i;
        this.assetNum = (String) item[i++];
        this.assetDesc = (String) item[i++];
        this.dateUsed = item[i] == null ? null : (Date) item[i];
        ++i;
        this.firstName = (String) item[i++];
        this.lastName = (String) item[i++];
        this.usedBy = this.getUsedBy(this.firstName, this.lastName);
        this.lastCalibrationDate = item[i] == null ? null : (Date) item[i];
        ++i;
        this.nextCalibrationDate = item[i] == null ? null : (Date) item[i];
        ++i;
        this.calibrationSeqNum = item[i] == null ? 0 : ((Number) item[i]).longValue();
        ++i;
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

    public Date getDateUsed() {
        return dateUsed;
    }

    public void setDateUsed(Date dateUsed) {
        this.dateUsed = dateUsed;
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

    public String getUsedBy() {
        return usedBy;
    }

    public void setUsedBy(String usedBy) {
        this.usedBy = usedBy;
    }

    public Date getLastCalibrationDate() {
        return lastCalibrationDate;
    }

    public void setLastCalibrationDate(Date lastCalibrationDate) {
        this.lastCalibrationDate = lastCalibrationDate;
    }

    public Date getNextCalibrationDate() {
        return nextCalibrationDate;
    }

    public void setNextCalibrationDate(Date nextCalibrationDate) {
        this.nextCalibrationDate = nextCalibrationDate;
    }

    public Long getCalibrationSeqNum() {
        return calibrationSeqNum;
    }

    public void setCalibrationSeqNum(Long calibrationSeqNum) {
        this.calibrationSeqNum = calibrationSeqNum;
    }

    private String getUsedBy(String firstName, String lastName) {
        if (isNullorEmpty(firstName) && isNullorEmpty(lastName)) {
            return "";
        }
        if (isNullorEmpty(firstName)) {
            return lastName;
        }
        if (isNullorEmpty(lastName)) {
            return firstName;
        }
        return firstName + " " + lastName;
    }
}
