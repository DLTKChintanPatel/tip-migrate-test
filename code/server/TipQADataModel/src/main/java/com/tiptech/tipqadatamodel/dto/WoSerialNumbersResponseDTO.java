// LINT_TAG AF9194F0DAE4621D1CDB59ADF34F220A32345B9A5BF6784E11A518AEBD6AB787
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SnTransCurr;
import java.util.List;

/**
 *
 * @author Anand
 */
public class WoSerialNumbersResponseDTO  extends BaseDTO{
    
    private List<SnTransCurr> snTransCurrList;

    public List<SnTransCurr> getSnTransCurrList() {
        return snTransCurrList;
    }

    public void setSnTransCurrList(List<SnTransCurr> snTransCurrList) {
        this.snTransCurrList = snTransCurrList;
    }

    @Override
    public String toString() {
        return "WoSerialNumbersResponseDTO{" + "snTransCurrList=" + snTransCurrList + '}';
    }

}
