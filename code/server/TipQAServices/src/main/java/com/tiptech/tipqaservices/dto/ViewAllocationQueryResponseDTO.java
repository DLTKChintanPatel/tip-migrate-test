// LINT_TAG 7F2C497974A6442C4C3874B636E5B615E6448467561DD08782610FFA457B2D04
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
