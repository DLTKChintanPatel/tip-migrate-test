// LINT_TAG 1EE94F382FF6CC0A52B80CD30C29179516D70749E8C92412D8D23E51639954C7
package com.tiptech.tipqadatamodel.domain;

public class GCharMngmntPartNumRel {
    private long gCharMngmntPartNumRelPk;
    private long gCharManagementPk;
    private String partNumber;
    private String partRevision;
    private String businessUnit;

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
