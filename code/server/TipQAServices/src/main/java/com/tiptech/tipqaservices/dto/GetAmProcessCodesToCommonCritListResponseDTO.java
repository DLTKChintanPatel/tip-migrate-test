/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmProcessToCrit;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetAmProcessCodesToCommonCritListResponseDTO extends BaseDTO{
    private List<AmProcessToCrit> processCodesToCommonCritList;

    public List<AmProcessToCrit> getProcessCodesToCommonCritList() {
        return processCodesToCommonCritList;
    }

    public void setProcessCodesToCommonCritList(List<AmProcessToCrit> processCodesToCommonCritList) {
        this.processCodesToCommonCritList = processCodesToCommonCritList;
    }

    
    
    
}
