/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class RoutingOpResponseDTO extends BaseDTO{
    private List<GOperation> operationList;

    public List<GOperation> getOperationList() {
        return operationList;
    }

    public void setOperationList(List<GOperation> operationList) {
        this.operationList = operationList;
    }
}
