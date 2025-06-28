// LINT_TAG 6AA4D7FF90EB1EF4C62D842D7A3AB89C7093A2D0E4141272705ADB03ABC4E11B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ChComplaintFindFormDTO;
import java.util.List;


public class ComplaintFindFormResponseDTO extends BaseDTO{
    List<ChComplaintFindFormDTO> complaintList;

    public void setComplaintList(List<ChComplaintFindFormDTO> complaintList) {
        this.complaintList = complaintList;
    }

    public List<ChComplaintFindFormDTO> getComplaintList() {
        return complaintList;
    }
}
