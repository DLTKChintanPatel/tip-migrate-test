// LINT_TAG 8B91B721C2BEE72C7EA5211560666CB1B64B4B7847B13D365C8DEA77A72A20ED
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CmChangeInfoForReportResponseDTO extends BaseDTO {

    private List<String> changeClassificationList;
    private List<String> changeDispositionList;
    private List<String> changePriorityList;

    public List<String> getChangeClassificationList() {
        return changeClassificationList;
    }

    public void setChangeClassificationList(List<String> changeClassificationList) {
        this.changeClassificationList = changeClassificationList;
    }

    public List<String> getChangeDispositionList() {
        return changeDispositionList;
    }

    public void setChangeDispositionList(List<String> changeDispositionList) {
        this.changeDispositionList = changeDispositionList;
    }

    public List<String> getChangePriorityList() {
        return changePriorityList;
    }

    public void setChangePriorityList(List<String> changePriorityList) {
        this.changePriorityList = changePriorityList;
    }
}
