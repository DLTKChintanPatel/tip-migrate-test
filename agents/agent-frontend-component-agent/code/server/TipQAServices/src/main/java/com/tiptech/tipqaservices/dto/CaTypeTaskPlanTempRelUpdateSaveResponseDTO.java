// LINT_TAG 3F85517B33BC77D8ADCE37A6AD1984515ECA107D8B1619A53C6885BAA115847B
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
