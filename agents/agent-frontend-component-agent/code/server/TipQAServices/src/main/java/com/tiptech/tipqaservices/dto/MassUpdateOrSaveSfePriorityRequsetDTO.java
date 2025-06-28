// LINT_TAG 68CCC15883A2BE397C71F28127CDABB4827C48AAC3229FC17BA32FC7787AA50
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class MassUpdateOrSaveSfePriorityRequsetDTO extends BaseRequestDTO {
    private List<String> workOrderList;
    private String priority;
    private boolean isDelete;

    public List<String> getWorkOrderList() {
        return workOrderList;
    }

    public void setWorkOrderList(List<String> workOrderList) {
        this.workOrderList = workOrderList;
    }

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public boolean isIsDelete() {
        return isDelete;
    }

    public void setIsDelete(boolean delete) {
        isDelete = delete;
    }
}
