// LINT_TAG 413F7E6CD8AE6298C6DA2F364EC956077A9DAE6FCE211A29D669AE86BA0E03F1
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
