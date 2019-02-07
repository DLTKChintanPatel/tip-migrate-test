// LINT_TAG 32BAFFDE0F35CF04F3FBEF9E338CDA0A04712628C0969A59547AEBAF16CAA09E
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
