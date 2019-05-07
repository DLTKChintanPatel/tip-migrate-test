// LINT_TAG 49A343232F65C061D548728C81A59EA2122F5037ED1280AC357CAFE77351FF6D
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
