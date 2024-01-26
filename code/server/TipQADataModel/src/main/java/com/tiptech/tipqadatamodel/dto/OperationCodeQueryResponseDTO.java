/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GOperation;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class OperationCodeQueryResponseDTO extends BaseDTO{
    private List<GOperation> operationCodeList;

    public List<GOperation> getOperationCodeList() {
        return operationCodeList;
    }

    public void setOperationCodeList(List<GOperation> operationCodeList) {
        this.operationCodeList = operationCodeList;
    }
    
    
}
