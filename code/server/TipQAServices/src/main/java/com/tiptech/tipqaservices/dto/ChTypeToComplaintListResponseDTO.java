// LINT_TAG 133961EC641DC5E17263456B939BBC82B520ECE60CB808EC60B3F1346B4AB1F4
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeToComplaintDTO;

import java.util.List;

public class ChTypeToComplaintListResponseDTO extends BaseDTO {
    private List<ChTypeToComplaintDTO> chTypeToComplaintList;

    public List<ChTypeToComplaintDTO> getChTypeToComplaintList() {
        return chTypeToComplaintList;
    }

    public void setChTypeToComplaintList(List<ChTypeToComplaintDTO> chTypeToComplaintList) {
        this.chTypeToComplaintList = chTypeToComplaintList;
    }
}
