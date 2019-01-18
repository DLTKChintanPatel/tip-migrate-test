// LINT_TAG 7E937AB6D68D39A783A4A0D544596E4E14E892DA74E5714056138B648AE81FCC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ChLetterListResponseDTO;
import java.util.List;


public class ChLetterListResp extends BaseDTO {
    
    private List<ChLetterListResponseDTO> chLetterList;

    public List<ChLetterListResponseDTO> getChLetterList() {
        return chLetterList;
    }

    public void setChLetterList(List<ChLetterListResponseDTO> chLetterList) {
        this.chLetterList = chLetterList;
    }

}
