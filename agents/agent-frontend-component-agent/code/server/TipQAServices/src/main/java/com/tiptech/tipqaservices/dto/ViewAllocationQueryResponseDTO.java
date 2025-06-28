// LINT_TAG 3A205C1BF4DF0DE9E8EBFB803444C0CCFCBBE25781C4CAD7AE9E8A4CDD07C2FA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ViewAllocationDTO;
import java.util.List;


public class ViewAllocationQueryResponseDTO extends BaseDTO{
    private List<ViewAllocationDTO> viewAllocationList;

    public void setViewAllocationList(List<ViewAllocationDTO> viewAllocationList) {
        this.viewAllocationList = viewAllocationList;
    }

    public List<ViewAllocationDTO> getViewAllocationList() {
        return viewAllocationList;
    }
}
