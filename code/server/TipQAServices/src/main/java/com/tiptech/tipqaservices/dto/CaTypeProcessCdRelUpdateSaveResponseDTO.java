// LINT_TAG 4EF7BFF61FE1EDA16511CE5B2990ABA8E7C9D972DCAA1DF55D7A614CC4C1DF97
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeProcessCdRelDTO;

/**
 *
 * @author lgh
 */
public class CaTypeProcessCdRelUpdateSaveResponseDTO extends BaseDTO {

    private CaTypeProcessCdRelDTO caTypeProcessCdRelRecord;

    public CaTypeProcessCdRelDTO getCaTypeProcessCdRelRecord() {
        return caTypeProcessCdRelRecord;
    }

    public void setCaTypeProcessCdRelRecord(CaTypeProcessCdRelDTO caTypeProcessCdRelRecord) {
        this.caTypeProcessCdRelRecord = caTypeProcessCdRelRecord;
    }

    @Override
    public String toString() {
        return "CaTypeProcessCdRelUpdateSaveResponseDTO{" + "caTypeProcessCdRelRecord=" + caTypeProcessCdRelRecord + '}';
    }

}
