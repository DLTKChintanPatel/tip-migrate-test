// LINT_TAG 1C7952B51F15552ABE5DD28319309D1991ED40EB13165C29B1FCC83CCF2FFE3F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeCorrectCdRelDTO;

/**
 *
 * @author lgh
 */
public class CaTypeCorrectCdRelUpdateSaveResponseDTO extends BaseDTO {

    private CaTypeCorrectCdRelDTO caTypeCorrectCdRelRecord;

    public CaTypeCorrectCdRelDTO getCaTypeCorrectCdRelRecord() {
        return caTypeCorrectCdRelRecord;
    }

    public void setCaTypeCorrectCdRelRecord(CaTypeCorrectCdRelDTO caTypeCorrectCdRelRecord) {
        this.caTypeCorrectCdRelRecord = caTypeCorrectCdRelRecord;
    }

    @Override
    public String toString() {
        return "CaTypeCorrectCdRelUpdateSaveResponseDTO{" + "caTypeCorrectCdRelRecord=" + caTypeCorrectCdRelRecord + '}';
    }

}
