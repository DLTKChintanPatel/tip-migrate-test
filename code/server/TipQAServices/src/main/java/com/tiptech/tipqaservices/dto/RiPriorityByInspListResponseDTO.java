// LINT_TAG 90498435836D28D11122E3036C15072B4A9DC3357BEC06022AE5B0DC33D84A2D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiPriorityByInspDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class RiPriorityByInspListResponseDTO extends BaseDTO {

    private List<RiPriorityByInspDTO> riPriorityByInspList;

    public List<RiPriorityByInspDTO> getRiPriorityByInspList() {
        return riPriorityByInspList;
    }

    public void setRiPriorityByInspList(List<RiPriorityByInspDTO> riPriorityByInspList) {
        this.riPriorityByInspList = riPriorityByInspList;
    }

    @Override
    public String toString() {
        return "RiPriorityByInspListResponseDTO{" + "riPriorityByInspList=" + riPriorityByInspList + '}';
    }
    
}
