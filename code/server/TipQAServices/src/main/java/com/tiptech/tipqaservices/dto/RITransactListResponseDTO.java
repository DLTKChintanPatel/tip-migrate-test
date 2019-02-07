// LINT_TAG 3450E8DB48238722405A8BC83640CB829BE378AF1B319A900D0DA924EE056C50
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

    @Override
    public String toString() {
        return "RITransactListResponseDTO{" + "transactList=" + transactList + '}';
    }

}
