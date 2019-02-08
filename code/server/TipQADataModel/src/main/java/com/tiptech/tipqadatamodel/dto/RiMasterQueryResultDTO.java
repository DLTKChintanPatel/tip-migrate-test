// LINT_TAG B519DD34D529DC55746A65FB374ACEE9AAAFB333BE1F8BCBABF1B51379E8B7BA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class RiMasterQueryResultDTO extends BaseDTO{
    private List<RiMasterQueryResultRecordDTO>  riMasterRelationList;

    public List<RiMasterQueryResultRecordDTO> getRiMasterRelationList() {
        return riMasterRelationList;
    }

    public void setRiMasterRelationList(List<RiMasterQueryResultRecordDTO> riMasterRelationList) {
        this.riMasterRelationList = riMasterRelationList;
    }

    @Override
    public String toString() {
        return "RiMasterQueryResultDTO{" + "riMasterRelationList=" + riMasterRelationList + '}';
    }
    
    
    
}
