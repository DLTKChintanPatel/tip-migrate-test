// LINT_TAG C07F5FC854FFFFAABDCF2DF0C586B3CA78BFFBFCD22421C3ECB6FB1F90247134
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiMaintainLocByInspDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class RiMaintainLocByInspListResponseDTO extends BaseDTO {

    private List<RiMaintainLocByInspDTO> riMaintainLocByInspList;

    public List<RiMaintainLocByInspDTO> getRiMaintainLocByInspList() {
        return riMaintainLocByInspList;
    }

    public void setRiMaintainLocByInspList(List<RiMaintainLocByInspDTO> riMaintainLocByInspList) {
        this.riMaintainLocByInspList = riMaintainLocByInspList;
    }

    @Override
    public String toString() {
        return "RiMaintainLocByInspListResponseDTO{" + "riMaintainLocByInspList=" + riMaintainLocByInspList + '}';
    }
    
}
