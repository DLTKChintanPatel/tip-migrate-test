// LINT_TAG CEC2B6D3B26F2FDBD3E34DA5CA0527C35F2043A748FF4E6A9AA2D2208402F892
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
public class IpProcessToCommonCriteriaListRequestDTO extends BaseRequestDTO {
    List<IpProcessToCommonCriteriaRequestDTO> processToCritList;

    public List<IpProcessToCommonCriteriaRequestDTO> getProcessToCritList() {
        return processToCritList;
    }

    public void setProcessToCritList(List<IpProcessToCommonCriteriaRequestDTO> processToCritList) {
        this.processToCritList = processToCritList;
    }
    
}
