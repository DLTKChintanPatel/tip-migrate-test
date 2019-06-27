// LINT_TAG 4F9AA5A1403348AB4558D27D9D811DF901B94C6B5794E7B6BFA471C5D81B9C9F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiSubTierAssociation;
import java.util.List;

/**
 *
 * @author chinmoy
 */
public class SaveRiSubTierAssociationRequestDTO extends BaseRequestDTO {
    List<RiSubTierAssociation> riSubTierAssociations;

    public SaveRiSubTierAssociationRequestDTO() {
        
    }
    
    public List<RiSubTierAssociation> getRiSubTierAssociations() {
        return riSubTierAssociations;
    }

    public void setRiSubTierAssociations(List<RiSubTierAssociation> riSubTierAssociations) {
        this.riSubTierAssociations = riSubTierAssociations;
    }
    
}
