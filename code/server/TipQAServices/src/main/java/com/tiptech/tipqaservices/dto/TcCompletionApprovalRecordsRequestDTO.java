// LINT_TAG CEFA354E77E1AAEE0EF959C2870841F6322FD73D97F73AA3D429D7A5AED84777
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class TcCompletionApprovalRecordsRequestDTO extends BaseRequestDTO {
    List<String> snUpperLevelPkList;

    public List<String> getSnUpperLevelPkList() {
        return snUpperLevelPkList;
    }

    public void setSnUpperLevelPkList(List<String> snUpperLevelPkList) {
        this.snUpperLevelPkList = snUpperLevelPkList;
    }
}