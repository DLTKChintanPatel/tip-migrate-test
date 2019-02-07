// LINT_TAG CE851AF3B840123ADF83477CFE8494B27B420E560EA7E19871A142B2FE78F17D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeFactoryCdRelDTO;

/**
 *
 * @author lgh
 */
public class CaTypeFactoryCdRelUpdateSaveResponseDTO extends BaseDTO {

    private CaTypeFactoryCdRelDTO caTypeFactoryCdRelRecord;

    public CaTypeFactoryCdRelDTO getCaTypeFactoryCdRelRecord() {
        return caTypeFactoryCdRelRecord;
    }

    public void setCaTypeFactoryCdRelRecord(CaTypeFactoryCdRelDTO caTypeFactoryCdRelRecord) {
        this.caTypeFactoryCdRelRecord = caTypeFactoryCdRelRecord;
    }

    @Override
    public String toString() {
        return "CaTypeFactoryCdRelUpdateSaveResponseDTO{" + "caTypeFactoryCdRelRecord=" + caTypeFactoryCdRelRecord + '}';
    }


}
