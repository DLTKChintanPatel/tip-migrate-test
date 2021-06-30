// LINT_TAG B08D34251FF71FAB13EE4028088B06CD2559E87F7314C2C9C845A14947EE56E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RskTypePotAreaOfImpactRelDTO;

import java.util.List;

public class RskTypePotAreaOfImpactResponseDTO extends BaseDTO {
    List<RskTypePotAreaOfImpactRelDTO> rskTypePotAreaOfImpactRelList;

    public List<RskTypePotAreaOfImpactRelDTO> getRskTypePotAreaOfImpactRelList() {
        return rskTypePotAreaOfImpactRelList;
    }

    public void setRskTypePotAreaOfImpactRelList(List<RskTypePotAreaOfImpactRelDTO> rskTypePotAreaOfImpactRelList) {
        this.rskTypePotAreaOfImpactRelList = rskTypePotAreaOfImpactRelList;
    }
}
