// LINT_TAG 87F54B30AECAA536F7ADD9EE3BD67F4DDD82363B5D256D069735CD048F4300FC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeTaskPlanTempRelDTO;

/**
 *
 * @author lgh
 */
public class CaTypeTaskPlanTempRelUpdateSaveResponseDTO extends BaseDTO {

    private CaTypeTaskPlanTempRelDTO caTypeTaskPlanTempRelRecord;

    public CaTypeTaskPlanTempRelDTO getCaTypeTaskPlanTempRelRecord() {
        return caTypeTaskPlanTempRelRecord;
    }

    public void setCaTypeTaskPlanTempRelRecord(CaTypeTaskPlanTempRelDTO caTypeTaskPlanTempRelRecord) {
        this.caTypeTaskPlanTempRelRecord = caTypeTaskPlanTempRelRecord;
    }

    @Override
    public String toString() {
        return "CaTypeTaskPlanTempRelUpdateSaveResponseDTO{" + "caTypeTaskPlanTempRelRecord=" + caTypeTaskPlanTempRelRecord + '}';
    }

}
