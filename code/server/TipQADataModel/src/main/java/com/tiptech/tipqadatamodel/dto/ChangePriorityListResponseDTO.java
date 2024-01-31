// LINT_TAG C05EA3AC09337F4308F8813F94CE762C8F949640FB86D187FC2808C6B50E72A6

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmChangePriority;

import java.util.List;

public class ChangePriorityListResponseDTO extends BaseDTO{
    private List<CmChangePriority> changePriorityRecordList;

    public List<CmChangePriority> getChangePriorityRecordList() {
        return changePriorityRecordList;
    }

    public void setChangePriorityRecordList(List<CmChangePriority> changePriorityRecordList) {
        this.changePriorityRecordList = changePriorityRecordList;
    }
}
