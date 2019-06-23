// LINT_TAG 23FD12AC81C9D8EA4041191A447EA9E4F84219C120BAECFDBC0E345B9C3DB0E6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Map;

/**
 *
 * @author Dhaivat
 */
public class GtTransactionOutToCustResponseDTO extends BaseDTO{
     private Map<String, String> failsList;

    public Map<String, String> getFailsList() {
        return failsList;
    }

    public void setFailsList(Map<String, String> failsList) {
        this.failsList = failsList;
    }
     
     
}
