// LINT_TAG 904263530C3E803AA862B82A7E10D7303699C41A72443483E53CA4803BC58140
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AcIdAssociation;
import com.tiptech.tipqadatamodel.dto.AcIdsDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CurrentBusinessUnitDTO;
import java.util.List;


public class SaveLoginIdResponseDTO extends BaseDTO{
    private AcIdsDTO acIds;
    private CurrentBusinessUnitDTO currentBusinessUnit;
    private List<AcIdAssociation> duplicateAssociations;

    public void setAcIds(AcIdsDTO acIds) {
        this.acIds = acIds;
    }

    public void setCurrentBusinessUnit(CurrentBusinessUnitDTO currentBusinessUnit) {
        this.currentBusinessUnit = currentBusinessUnit;
    }

    public AcIdsDTO getAcIds() {
        return acIds;
    }

    public CurrentBusinessUnitDTO getCurrentBusinessUnit() {
        return currentBusinessUnit;
    }

    public List<AcIdAssociation> getDuplicateAssociations() {
        return duplicateAssociations;
    }

    public void setDuplicateAssociations(List<AcIdAssociation> duplicateAssociations) {
        this.duplicateAssociations = duplicateAssociations;
    }
    
}
