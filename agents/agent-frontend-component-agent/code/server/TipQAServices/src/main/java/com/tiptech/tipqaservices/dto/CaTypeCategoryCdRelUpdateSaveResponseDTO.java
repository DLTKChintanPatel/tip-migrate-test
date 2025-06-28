// LINT_TAG F5A05813187A82A5F92284A240FFD4E1DE605B8A992086F09CBB2CBB406333AB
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
