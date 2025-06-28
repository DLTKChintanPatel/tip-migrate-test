// LINT_TAG 77E22B2056EFBF4EBBAFB3344470DD843162E4A4B14BAD422DE0AB9A85538DC2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeStdLnRelDTO;

/**
 *
 * @author lgh
 */
public class CaTypeStdLnRelUpdateSaveResponseDTO extends BaseDTO {

    private CaTypeStdLnRelDTO caTypeStdLnRelRecord;

    public CaTypeStdLnRelDTO getCaTypeStdLnRelRecord() {
        return caTypeStdLnRelRecord;
    }

    public void setCaTypeStdLnRelRecord(CaTypeStdLnRelDTO caTypeStdLnRelRecord) {
        this.caTypeStdLnRelRecord = caTypeStdLnRelRecord;
    }

    @Override
    public String toString() {
        return "CaTypeStdLnRelUpdateSaveResponseDTO{" + "caTypeStdLnRelRecord=" + caTypeStdLnRelRecord + '}';
    }
    

}
