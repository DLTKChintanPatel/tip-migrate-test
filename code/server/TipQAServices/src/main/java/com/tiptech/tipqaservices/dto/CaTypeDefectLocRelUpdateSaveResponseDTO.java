// LINT_TAG 8178BDAE7EBB7E5267131FCBDED9B4D9FDD5F0AD2ADEEC5EC95BDDE8CD6400F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeDefectLocRelDTO;

/**
 *
 * @author lgh
 */
public class CaTypeDefectLocRelUpdateSaveResponseDTO extends BaseDTO {

    private CaTypeDefectLocRelDTO caTypeDefectLocRelRecord;

    public CaTypeDefectLocRelDTO getCaTypeDefectLocRelRecord() {
        return caTypeDefectLocRelRecord;
    }

    public void setCaTypeDefectLocRelRecord(CaTypeDefectLocRelDTO caTypeDefectLocRelRecord) {
        this.caTypeDefectLocRelRecord = caTypeDefectLocRelRecord;
    }

    @Override
    public String toString() {
        return "CaTypeDefectLocRelUpdateSaveResponseDTO{" + "caTypeDefectLocRelRecord=" + caTypeDefectLocRelRecord + '}';
    }


}
