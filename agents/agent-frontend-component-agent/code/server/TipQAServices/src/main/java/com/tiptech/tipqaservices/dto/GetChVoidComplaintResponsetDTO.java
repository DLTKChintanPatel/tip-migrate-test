// LINT_TAG 2DAA84D91684B8BCD12126A6118576714DDE997D42B529C50807A935DBCB50CD
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ChVoidComplaintResponseDTO;
import java.util.List;

public class GetChVoidComplaintResponsetDTO extends BaseDTO{
    private List<ChVoidComplaintResponseDTO> complaintList;

    public List<ChVoidComplaintResponseDTO> getComplaintList() {
        return complaintList;
    }

    public void setComplaintList(List<ChVoidComplaintResponseDTO> complaintList) {
        this.complaintList = complaintList;
    }
    
}
