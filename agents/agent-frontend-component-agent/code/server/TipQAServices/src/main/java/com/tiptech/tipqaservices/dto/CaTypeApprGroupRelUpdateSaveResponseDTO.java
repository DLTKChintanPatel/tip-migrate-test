// LINT_TAG 6D53AE408CB45AF2FE9B9111DAF24903F7B36683486CF2ADC0BF9461E68F7FC0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeApprGroupRelDTO;

/**
 *
 * @author lgh
 */
public class CaTypeApprGroupRelUpdateSaveResponseDTO extends BaseDTO {

    private CaTypeApprGroupRelDTO caTypeApprGroupRelRecord;

    public CaTypeApprGroupRelDTO getCaTypeApprGroupRelRecord() {
        return caTypeApprGroupRelRecord;
    }

    public void setCaTypeApprGroupRelRecord(CaTypeApprGroupRelDTO caTypeApprGroupRelRecord) {
        this.caTypeApprGroupRelRecord = caTypeApprGroupRelRecord;
    }

    @Override
    public String toString() {
        return "CaTypeApprGroupRelUpdateSaveResponseDTO{" + "caTypeApprGroupRelRecord=" + caTypeApprGroupRelRecord + '}';
    }
    

}
