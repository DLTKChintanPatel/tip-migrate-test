// LINT_TAG A00BC907A1F11E8D0FB4188AA8BB048A69DA2A27FF68F79F111F2CF9E161BE3A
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
public class GtTransactionOutToTransResponseDTO extends BaseDTO{
    private Map<String, String> failsList;

    public Map<String, String> getFailsList() {
        return failsList;
    }

    public void setFailsList(Map<String, String> failsList) {
        this.failsList = failsList;
    }
    
    
}
