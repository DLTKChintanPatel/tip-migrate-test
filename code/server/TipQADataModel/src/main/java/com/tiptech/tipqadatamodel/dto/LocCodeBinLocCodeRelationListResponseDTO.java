// LINT_TAG DDA8F6D73A6DB05B99757DDB577D7462C547E2B4F9D48F76E95DE8EA154CC65B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class LocCodeBinLocCodeRelationListResponseDTO extends BaseDTO{
    private List<LocCodeBinLocCodeRelationDTO> relationList;

    public List<LocCodeBinLocCodeRelationDTO> getRelationList() {
        return relationList;
    }

    public void setRelationList(List<LocCodeBinLocCodeRelationDTO> relationList) {
        this.relationList = relationList;
    }
}
