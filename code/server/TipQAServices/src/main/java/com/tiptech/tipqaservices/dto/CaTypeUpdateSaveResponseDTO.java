// LINT_TAG 40A5BC800919F10E0FAB2CD0280B32A381C55A78C083802923503FAEEBC5BA88
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author lgh
 */
public class CaTypeUpdateSaveResponseDTO extends BaseDTO {

    private CaType caTypeRecord;

    public CaType getCaTypeRecord() {
        return caTypeRecord;
    }

    public void setCaTypeRecord(CaType caTypeRecord) {
        this.caTypeRecord = caTypeRecord;
    }

}
