// LINT_TAG 741F687DD550004C03C81A9C9AE9C0A263CFF4C552184283E3B64B68DD5502AB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AmCriteria;
import java.util.List;

/**
 *
 * @author rs
 */
public class GetAuditSpecificCriteriaListResponseDTO extends BaseDTO{
    private List<AmCriteria> amCriteriaList; 

    public List<AmCriteria> getAmCriteriaList() {
        return amCriteriaList;
    }

    public void setAmCriteriaList(List<AmCriteria> amCriteriaList) {
        this.amCriteriaList = amCriteriaList;
    }
}
