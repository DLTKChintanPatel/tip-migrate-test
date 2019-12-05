// LINT_TAG 6D7625DEE9A0FFF8A15002F56DC809A78C2235A167703AB6C7D24AD1EF5F0A3B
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
