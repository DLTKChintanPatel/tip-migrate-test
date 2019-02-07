// LINT_TAG 30C02959A11787D860D6AB696078023B782311F452B78E86A02C9BEAE72340B0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaLetterDTO;

/**
 *
 * @author lgh
 */
public class CaLetterUpdateSaveResponseDTO extends BaseDTO {

    private CaLetterDTO caLetterRecord;

    public CaLetterDTO getCaLetterRecord() {
        return caLetterRecord;
    }

    public void setCaLetterRecord(CaLetterDTO caLetterRecord) {
        this.caLetterRecord = caLetterRecord;
    }

    @Override
    public String toString() {
        return "CaLetterUpdateSaveResponseDTO{" + "caLetterRecord=" + caLetterRecord + '}';
    }
    
}
