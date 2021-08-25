// LINT_TAG 5E4D0A57338F7AF5F000BFBE1AF3F55C33FF735E6BA4F698DE04DCA868AFEC6D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RskPotAreaOfImpact;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class PotentialAreasOfImpactResponseDTO extends BaseDTO {
    
    private List<RskPotAreaOfImpact> potentialAreasOfImpactList;

    public List<RskPotAreaOfImpact> getPotentialAreasOfImpactList() {
        return potentialAreasOfImpactList;
    }

    public void setPotentialAreasOfImpactList(List<RskPotAreaOfImpact> potentialAreasOfImpactList) {
        this.potentialAreasOfImpactList = potentialAreasOfImpactList;
    }
}
