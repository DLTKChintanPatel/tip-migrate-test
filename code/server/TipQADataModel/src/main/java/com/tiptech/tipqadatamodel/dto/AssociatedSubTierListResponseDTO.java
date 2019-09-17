// LINT_TAG 8FD6CB1D467B77264FACD92F0A269188710384501989CFB290A692ABA3AD0115

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiSubTierAssociation;
import java.util.List;

public class AssociatedSubTierListResponseDTO extends BaseDTO {
    
    private List<RiSubTierAssociation> subtiers = null;
    
    public AssociatedSubTierListResponseDTO() {};
    
    public AssociatedSubTierListResponseDTO(List<RiSubTierAssociation> list){
        this.subtiers = list;
    }

    public List<RiSubTierAssociation> getSubtiers() {
        return subtiers;
    }

    public void setSubtiers(List<RiSubTierAssociation> subtiers) {
        this.subtiers = subtiers;
    }
    
}

