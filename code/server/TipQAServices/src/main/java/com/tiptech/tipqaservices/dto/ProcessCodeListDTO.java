/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class ProcessCodeListDTO extends BaseDTO{

    List<GProcessCodes> processCodesList;

    public List<GProcessCodes> getProcessCodesList() {
        return processCodesList;
    }

    public void setProcessCodesList(List<GProcessCodes> processCodesList) {
        this.processCodesList = processCodesList;
    }

    @Override
    public String toString() {
        return "ProcessCodeListDTO{" + "processCodesList=" + processCodesList + '}';
    }
    
    
}
