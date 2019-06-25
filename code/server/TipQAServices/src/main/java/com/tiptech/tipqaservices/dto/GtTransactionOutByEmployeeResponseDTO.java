// LINT_TAG 2362258272EE8557CE33BF90BFD6786CBA9C54B642C38B23C4EC83CA6ADF9652
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;
import java.util.Map;

/**
 *
 * @author Dhaivat
 */
public class GtTransactionOutByEmployeeResponseDTO extends BaseRequestDTO{
    Map<String, String>  failsList;
    private List<GtCheckoutPreventValidInfo> failedToolListForPreventValid;

    public Map<String, String> getFailsList() {
        return failsList;
    }

    public void setFailsList(Map<String, String> failsList) {
        this.failsList = failsList;
    }

    public List<GtCheckoutPreventValidInfo> getFailedToolListForPreventValid() {
        return failedToolListForPreventValid;
    }

    public void setFailedToolListForPreventValid(List<GtCheckoutPreventValidInfo> failedToolListForPreventValid) {
        this.failedToolListForPreventValid = failedToolListForPreventValid;
    }
    
}

