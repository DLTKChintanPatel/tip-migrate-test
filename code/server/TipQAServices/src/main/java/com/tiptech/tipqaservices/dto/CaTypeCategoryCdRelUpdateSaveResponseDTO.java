// LINT_TAG 86BC85A1ACBCF28F8F2B0900052DE392FDF7D43BCDF396DF8B12CAA4C22E5EC9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeCategoryCdRelDTO;

/**
 *
 * @author lgh
 */
public class CaTypeCategoryCdRelUpdateSaveResponseDTO extends BaseDTO {

    private CaTypeCategoryCdRelDTO caTypeCategoryCdRelRecord;

    public CaTypeCategoryCdRelDTO getCaTypeCategoryCdRelRecord() {
        return caTypeCategoryCdRelRecord;
    }

    public void setCaTypeCategoryCdRelRecord(CaTypeCategoryCdRelDTO caTypeCategoryCdRelRecord) {
        this.caTypeCategoryCdRelRecord = caTypeCategoryCdRelRecord;
    }

    @Override
    public String toString() {
        return "CaTypeCategoryCdRelUpdateSaveResponseDTO{" + "caTypeCategoryCdRelRecord=" + caTypeCategoryCdRelRecord + '}';
    }
    
}
