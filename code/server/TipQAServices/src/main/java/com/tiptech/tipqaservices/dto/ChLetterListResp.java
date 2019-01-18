// LINT_TAG 21505DCD914D15AB0221D44F291067707010A3BAC173CBAA85E3B91E99853FD6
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
