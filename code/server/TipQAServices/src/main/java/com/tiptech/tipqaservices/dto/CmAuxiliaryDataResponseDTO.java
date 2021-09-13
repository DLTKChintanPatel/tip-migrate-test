// LINT_TAG C84FD2A888F48CD104798571BB6BDA83CB4434C1217C91B22C3D2C9F1541BED4
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmChangeClassification;
import com.tiptech.tipqadatamodel.domain.CmChangeDisposition;
import com.tiptech.tipqadatamodel.domain.CmChangePriority;
import com.tiptech.tipqadatamodel.domain.CmPwadmin;
import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CmAuxiliaryDataResponseDTO extends BaseDTO {
    private CmPwadmin cmPwadmin;
    private List<GCategory> categoryList;
    private List<CmChangeDisposition> changeDispositionList;
    private List<CmChangeClassification> changeClassificationList;
    private List<CmChangePriority> changePriorityList;

    public CmPwadmin getCmPwadmin() {
        return cmPwadmin;
    }

    public void setCmPwadmin(CmPwadmin cmPwadmin) {
        this.cmPwadmin = cmPwadmin;
    }

    public List<GCategory> getCategoryList() {
        return categoryList;
    }

    public void setCategoryList(List<GCategory> categoryList) {
        this.categoryList = categoryList;
    }

    public List<CmChangeDisposition> getChangeDispositionList() {
        return changeDispositionList;
    }

    public void setChangeDispositionList(List<CmChangeDisposition> changeDispositionList) {
        this.changeDispositionList = changeDispositionList;
    }

    public List<CmChangeClassification> getChangeClassificationList() {
        return changeClassificationList;
    }

    public void setChangeClassificationList(List<CmChangeClassification> changeClassificationList) {
        this.changeClassificationList = changeClassificationList;
    }

    public List<CmChangePriority> getChangePriorityList() {
        return changePriorityList;
    }

    public void setChangePriorityList(List<CmChangePriority> changePriorityList) {
        this.changePriorityList = changePriorityList;
    }
}
