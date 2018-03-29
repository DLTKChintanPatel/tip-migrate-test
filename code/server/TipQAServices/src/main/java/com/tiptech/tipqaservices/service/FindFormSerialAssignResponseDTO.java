/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class FindFormSerialAssignResponseDTO extends BaseDTO{
    private List<GSerialAssign> serialAssignList;

    public List<GSerialAssign> getSerialAssignList() {
        return serialAssignList;
    }

    public void setSerialAssignList(List<GSerialAssign> serialAssignList) {
        this.serialAssignList = serialAssignList;
    }
    
}
