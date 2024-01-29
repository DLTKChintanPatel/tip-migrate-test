// LINT_TAG AC6E9A5B90A50D91CF4E16CA5DD07E12DFF1FCC5745FF1C81C19D6C101ECFD22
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
