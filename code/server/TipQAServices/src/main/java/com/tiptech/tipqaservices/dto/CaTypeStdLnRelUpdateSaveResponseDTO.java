// LINT_TAG C1C9B1A48C1B368E3A719CC621EDEFDC7964A80B2C5D5DD69433A6378E33675D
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
