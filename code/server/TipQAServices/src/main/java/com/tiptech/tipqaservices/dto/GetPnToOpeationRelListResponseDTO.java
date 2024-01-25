/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GPnToOperation;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetPnToOpeationRelListResponseDTO extends BaseDTO{
    private List<GPnToOperation> pnToOperationList;

    public List<GPnToOperation> getPnToOperationList() {
        return pnToOperationList;
    }

    public void setPnToOperationList(List<GPnToOperation> pnToOperationList) {
        this.pnToOperationList = pnToOperationList;
    }
}
