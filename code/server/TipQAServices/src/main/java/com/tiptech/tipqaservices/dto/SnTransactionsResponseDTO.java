/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SnTransactionsDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class SnTransactionsResponseDTO extends BaseDTO{
    
    private List<SnTransactionsDTO> snTransHist;

    public List<SnTransactionsDTO> getSnTransHist() {
        return snTransHist;
    }

    public void setSnTransHist(List<SnTransactionsDTO> snTransHist) {
        this.snTransHist = snTransHist;
    }

}
