// LINT_TAG F367B122F23638BB4692DC7D4452979A65D249AF6B8D777D515186CB3BBE5BCD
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
