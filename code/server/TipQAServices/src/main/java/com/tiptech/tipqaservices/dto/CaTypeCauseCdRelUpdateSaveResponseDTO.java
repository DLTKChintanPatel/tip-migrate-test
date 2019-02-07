// LINT_TAG DB3DCFF4A51B822DA7253D7899C9EC55DBA6D6B000E44726CCFBB04743A6C9B8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeCauseCdRelDTO;

/**
 *
 * @author lgh
 */
public class CaTypeCauseCdRelUpdateSaveResponseDTO extends BaseDTO {

    private CaTypeCauseCdRelDTO caTypeCauseCdRelRecord;

    public CaTypeCauseCdRelDTO getCaTypeCauseCdRelRecord() {
        return caTypeCauseCdRelRecord;
    }

    public void setCaTypeCauseCdRelRecord(CaTypeCauseCdRelDTO caTypeCauseCdRelRecord) {
        this.caTypeCauseCdRelRecord = caTypeCauseCdRelRecord;
    }

    @Override
    public String toString() {
        return "CaTypeCauseCdRelUpdateSaveResponseDTO{" + "caTypeCauseCdRelRecord=" + caTypeCauseCdRelRecord + '}';
    }
    

}
