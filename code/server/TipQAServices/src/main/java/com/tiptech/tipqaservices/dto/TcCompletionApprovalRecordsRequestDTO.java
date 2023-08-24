// LINT_TAG CEFA354E77E1AAEE0EF959C2870841F6322FD73D97F73AA3D429D7A5AED84777
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetUpperLevelTcRequestDTO;

import java.util.List;

public class TcCompletionApprovalRecordsRequestDTO extends BaseRequestDTO {
    List<GetUpperLevelTcRequestDTO> upperLevelTcRequestDtoList;

    public List<GetUpperLevelTcRequestDTO> getUpperLevelTcRequestDtoList() {
        return upperLevelTcRequestDtoList;
    }

    public void setUpperLevelTcRequestDtoList(List<GetUpperLevelTcRequestDTO> upperLevelTcRequestDtoList) {
        this.upperLevelTcRequestDtoList = upperLevelTcRequestDtoList;
    }
}