/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.util.List;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Dhaivat
 */
public class GetPnByTcmInventoryResponseDTO extends BaseDTO{
    private List<String> pnList;

    public List<String> getPnList() {
        return pnList;
    }

    public void setPnList(List<String> pnList) {
        this.pnList = pnList;
    }
    
}
