// LINT_TAG 721B4267EA2B4B14A5AF24EFECF6C8D7E0EB82770AE58AB9CB3A3CFBFC569EB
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
