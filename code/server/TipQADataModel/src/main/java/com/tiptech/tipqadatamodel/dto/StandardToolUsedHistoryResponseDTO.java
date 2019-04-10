// LINT_TAG 50D17B94E9281589DE07C41AF72B0528B17C2485CCEC3941493530EFC697C81A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class StandardToolUsedHistoryResponseDTO extends BaseDTO{
    private List<StandardToolUsedHistoryObj> standardToolUsedHistoryList;

    public List<StandardToolUsedHistoryObj> getStandardToolUsedHistoryList() {
        return standardToolUsedHistoryList;
    }

    public void setStandardToolUsedHistoryList(List<StandardToolUsedHistoryObj> standardToolUsedHistoryList) {
        this.standardToolUsedHistoryList = standardToolUsedHistoryList;
    }
            
           
}
