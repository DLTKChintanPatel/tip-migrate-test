// LINT_TAG D22FD530050C1D0D130DCC95A24CF6D57C61066DF7C9C11B72FC45A98902CB7E
package com.tiptech.tipqaservices.dto;

 import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RskTypePotAreaOfImpactRelDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeTaskPlanTempRelDTO;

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
