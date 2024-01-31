/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author aef
 */
public class IpProcessToCommonCriteriaListRequestDTO{
    List<IpProcessToCommonCriteriaRequestDTO> processToCritList;

    public List<IpProcessToCommonCriteriaRequestDTO> getProcessToCritList() {
        return processToCritList;
    }

    public void setProcessToCritList(List<IpProcessToCommonCriteriaRequestDTO> processToCritList) {
        this.processToCritList = processToCritList;
    }
    
}
