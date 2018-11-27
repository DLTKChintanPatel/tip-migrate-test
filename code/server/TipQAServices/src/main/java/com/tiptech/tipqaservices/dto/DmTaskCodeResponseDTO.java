// LINT_TAG 4202E69B65622A9313B65C42DE01C1418F8535BB1DEED6D4A959D549F4D0D840
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Ryali
 */
public class DmTaskCodeResponseDTO extends BaseDTO {
    
     private List<GTaskCode> dmTaskCodeList;

    public DmTaskCodeResponseDTO() {
    }

    public List<GTaskCode> getDmTaskCodeList() {
        return dmTaskCodeList;
    }

    public void setDmTaskCodeList(List<GTaskCode> dmTaskCodeList) {
        this.dmTaskCodeList = dmTaskCodeList;
    }

    
}
