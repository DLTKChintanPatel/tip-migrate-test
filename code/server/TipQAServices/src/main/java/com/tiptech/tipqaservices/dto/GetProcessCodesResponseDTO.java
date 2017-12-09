/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetProcessCodesResponseDTO extends BaseDTO{
    private List<GProcessCodes> processCodeList;

    public List<GProcessCodes> getProcessCodeList() {
        return processCodeList;
    }

    public void setProcessCodeList(List<GProcessCodes> processCodeList) {
        this.processCodeList = processCodeList;
    }
    
    
}
