// LINT_TAG E88DFC2F1361C37F824176941F785343F6249B4A6693A09921F1A7CF0A72F1D5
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
