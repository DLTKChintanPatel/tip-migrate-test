// LINT_TAG A53754B23A10B76A393B86AD131B969A715812CA36935566C902945B4C3F5FFC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiCriteria;
import java.util.List;

/**
 *
 * @author rs
 */
public class RiSpecCriteriaListResponseDTO extends BaseDTO {
    private List<RiCriteria> riCriteriaRecords;

    public List<RiCriteria> getRiCriteriaRecords() {
        return riCriteriaRecords;
    }

    public void setRiCriteriaRecords(List<RiCriteria> riCriteriaRecords) {
        this.riCriteriaRecords = riCriteriaRecords;
    }
}
