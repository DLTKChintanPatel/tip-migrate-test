// LINT_TAG 7D128D7E16942D7A2B0C996296CA6A64CF31D63298096B12F9E94C9A2AE1D00A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeDefectLocRelDTO;

/**
 *
 * @author lgh
 */
public class CaTypeDefectLocRelUpdateSaveResponseDTO extends BaseDTO {

    private CaTypeDefectLocRelDTO caTypeDefectLocRelRecord;

    public CaTypeDefectLocRelDTO getCaTypeDefectLocRelRecord() {
        return caTypeDefectLocRelRecord;
    }

    public void setCaTypeDefectLocRelRecord(CaTypeDefectLocRelDTO caTypeDefectLocRelRecord) {
        this.caTypeDefectLocRelRecord = caTypeDefectLocRelRecord;
    }

    @Override
    public String toString() {
        return "CaTypeDefectLocRelUpdateSaveResponseDTO{" + "caTypeDefectLocRelRecord=" + caTypeDefectLocRelRecord + '}';
    }


}
