// LINT_TAG 11C434673B4FFF90C37C2076A45DB13E4D03A2B6525436C17FF42A44D6DE1932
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
