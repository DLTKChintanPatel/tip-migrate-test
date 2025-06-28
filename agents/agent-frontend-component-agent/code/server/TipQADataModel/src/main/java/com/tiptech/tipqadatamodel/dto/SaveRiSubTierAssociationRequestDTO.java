// LINT_TAG 91B3EFDD5C8A042CCA68701AAEB1F214812C351C7FDF62354E8B2452D25BC8CF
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
    long riRecordPk;
    private long riRecordRevision;

    public SaveRiSubTierAssociationRequestDTO() {
        
    }
    
    public List<RiSubTierAssociation> getRiSubTierAssociations() {
        return riSubTierAssociations;
    }

    public void setRiSubTierAssociations(List<RiSubTierAssociation> riSubTierAssociations) {
        this.riSubTierAssociations = riSubTierAssociations;
    }

    public long getRiRecordPk() {
        return riRecordPk;
    }

    public void setRiRecordPk(long riRecordPk) {
        this.riRecordPk = riRecordPk;
    }

    public long getRiRecordRevision() {
        return riRecordRevision;
    }

    public void setRiRecordRevision(long riRecordRevision) {
        this.riRecordRevision = riRecordRevision;
    }
}
