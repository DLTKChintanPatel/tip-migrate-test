// LINT_TAG CBD01DFE6754D30018A3FDDC1D47ABD4BF79186FC41BE45EBF45F72B8412A58E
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
