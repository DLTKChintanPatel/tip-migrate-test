// LINT_TAG 5F51A5A17C8080478193F351C0A71F9CC284DF1C3752A93FD8F1A71ED88DA3D7

package com.tiptech.tipqadatamodel.dto;

public class ChangeClassificationListRequestDTO extends BaseRequestDTO{
    private String changeClassification;
    private String changeClassificationDesc;

    public String getChangeClassification() {
        return changeClassification;
    }

    public void setChangeClassification(String changeClassification) {
        this.changeClassification = changeClassification;
    }

    public String getChangeClassificationDesc() {
        return changeClassificationDesc;
    }

    public void setChangeClassificationDesc(String changeClassificationDesc) {
        this.changeClassificationDesc = changeClassificationDesc;
    }
}
