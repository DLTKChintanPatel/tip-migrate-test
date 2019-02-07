// LINT_TAG A76491B2D4158FCA2F7E23A023DA27CB4F0618997AB6459127016FB838B8F90D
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
