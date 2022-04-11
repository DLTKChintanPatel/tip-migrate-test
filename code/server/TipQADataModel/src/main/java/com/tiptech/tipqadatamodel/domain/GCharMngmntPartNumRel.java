// LINT_TAG A119C5E72870AB371CA77C7EFB111E87D9FE179D07ADDCEE1097B8E4D71A6415
package com.tiptech.tipqadatamodel.domain;

public class GCharMngmntPartNumRel {
    private long gCharMngmntPartNumRelPk;
    private long gCharManagementPk;
    private String partNumber;
    private String partRevision;
    private String businessUnit;
    private String rStatus;

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public long getgCharMngmntPartNumRelPk() {
        return gCharMngmntPartNumRelPk;
    }

    public void setgCharMngmntPartNumRelPk(long gCharMngmntPartNumRelPk) {
        this.gCharMngmntPartNumRelPk = gCharMngmntPartNumRelPk;
    }

    public long getgCharManagementPk() {
        return gCharManagementPk;
    }

    public void setgCharManagementPk(long gCharManagementPk) {
        this.gCharManagementPk = gCharManagementPk;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
