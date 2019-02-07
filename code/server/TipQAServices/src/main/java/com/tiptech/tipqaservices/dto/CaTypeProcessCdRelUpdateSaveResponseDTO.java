// LINT_TAG D457C70EAF051C7C12C979EFED42D898DC5A63A99A2C9D8B9319E6C72E590DB1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeProcessCdRelDTO;

/**
 *
 * @author lgh
 */
public class CaTypeProcessCdRelUpdateSaveResponseDTO extends BaseDTO {

    private CaTypeProcessCdRelDTO caTypeProcessCdRelRecord;

    public CaTypeProcessCdRelDTO getCaTypeProcessCdRelRecord() {
        return caTypeProcessCdRelRecord;
    }

    public void setCaTypeProcessCdRelRecord(CaTypeProcessCdRelDTO caTypeProcessCdRelRecord) {
        this.caTypeProcessCdRelRecord = caTypeProcessCdRelRecord;
    }

    @Override
    public String toString() {
        return "CaTypeProcessCdRelUpdateSaveResponseDTO{" + "caTypeProcessCdRelRecord=" + caTypeProcessCdRelRecord + '}';
    }

}
