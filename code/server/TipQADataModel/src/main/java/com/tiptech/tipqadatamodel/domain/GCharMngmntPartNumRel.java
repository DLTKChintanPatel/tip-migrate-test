// LINT_TAG 4779CEAB2B54E2292F9697B62C23BA658FB7468BBF6BCF637A0CC0039856B592
package com.tiptech.tipqadatamodel.domain;

public class GCharMngmntPartNumRel {
    private long gCharMngmntPartNumRelPk;
    private long gCharManagementPk;
    private String partNumber;
    private String partRevision;
    private String businessUnit;
    private String rStatus;

    public GCharMngmntPartNumRel() {

    }

    public GCharMngmntPartNumRel(long gCharMngmntPartNumRelPk, long gCharManagementPk, String partNumber, String partRevision, String businessUnit, String rStatus) {
        this.gCharMngmntPartNumRelPk = gCharMngmntPartNumRelPk;
        this.gCharManagementPk = gCharManagementPk;
        this.partNumber = partNumber;
        this.partRevision = partRevision;
        this.businessUnit = businessUnit;
        this.rStatus = rStatus;
    }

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
