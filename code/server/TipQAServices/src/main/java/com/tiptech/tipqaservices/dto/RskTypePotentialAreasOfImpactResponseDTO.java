// LINT_TAG D22FD530050C1D0D130DCC95A24CF6D57C61066DF7C9C11B72FC45A98902CB7E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ApqTypeTaskPlanTempRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RskTypePotentialAreasOfImpactRelDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeTaskPlanTempRelDTO;

import java.util.List;

public class RskTypePotentialAreasOfImpactResponseDTO extends BaseDTO {
    List<RskTypePotentialAreasOfImpactRelDTO> rskTypePotentialAreasOfImpactRelList;

    public List<RskTypePotentialAreasOfImpactRelDTO> getRskTypePotentialAreasOfImpactRelList() {
        return rskTypePotentialAreasOfImpactRelList;
    }

    public void setRskTypePotentialAreasOfImpactRelList(List<RskTypePotentialAreasOfImpactRelDTO> rskTypePotentialAreasOfImpactRelList) {
        this.rskTypePotentialAreasOfImpactRelList = rskTypePotentialAreasOfImpactRelList;
    }
}
