// LINT_TAG 678B247EE998B52E18A5C966E34575CB18C56297E9C38FB37908E3AC68AD3D02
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
