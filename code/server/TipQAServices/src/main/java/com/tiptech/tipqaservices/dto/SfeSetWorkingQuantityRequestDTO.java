// LINT_TAG D42D36D5BDF54FAC4340F8FE8EB7F36DEF39259FB72EFE32D43937EC216CA203
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class SfeSetWorkingQuantityRequestDTO extends BaseRequestDTO {
    private List<SfeSetWorkingQuantityBatchCreateInfoDTO> batchCreateInfoList;
    private String groupNumber;

    public List<SfeSetWorkingQuantityBatchCreateInfoDTO> getBatchCreateInfoList() {
        return batchCreateInfoList;
    }

    public void setBatchCreateInfoList(List<SfeSetWorkingQuantityBatchCreateInfoDTO> batchCreateInfoList) {
        this.batchCreateInfoList = batchCreateInfoList;
    }

    public String getGroupNumber() {
        return groupNumber;
    }

    public void setGroupNumber(String groupNumber) {
        this.groupNumber = groupNumber;
    }
}
