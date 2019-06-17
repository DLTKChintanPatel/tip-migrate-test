/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Map;

/**
 *
 * @author Dhaivat
 */
public class GtTransactionOutByEmployeeResponseDTO extends BaseDTO{
    Map<String, String>  failsList;

    public Map<String, String> getFailsList() {
        return failsList;
    }

    public void setFailsList(Map<String, String> failsList) {
        this.failsList = failsList;
    }


    
    
}
