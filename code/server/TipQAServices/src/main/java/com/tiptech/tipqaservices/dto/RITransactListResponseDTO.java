// LINT_TAG 8A024E00E4C9D88CAA08BBEA526080E92FC2326543A55F3E1DEF33A81806D6D9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RiTransactDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class RITransactListResponseDTO extends BaseDTO {

    private List<RiTransactDTO> transactList;

    public RITransactListResponseDTO() {
    }

    public List<RiTransactDTO> getTransactList() {
        return transactList;
    }

    public void setTransactList(List<RiTransactDTO> transactList) {
        this.transactList = transactList;
    }

}
