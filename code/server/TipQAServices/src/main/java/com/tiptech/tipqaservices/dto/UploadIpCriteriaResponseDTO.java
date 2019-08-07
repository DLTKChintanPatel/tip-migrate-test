// LINT_TAG 7D241F973EC74933577BF29BAB5EAF69840BE1B5AE77C1A9613E52853318EC35
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author mwi
 */
public class UploadIpCriteriaResponseDTO extends BaseDTO{
    private List<SaveIpCriteriaRequestDTO> ipCriteriaList;

    public List<SaveIpCriteriaRequestDTO> getIpCriteriaList() {
        return ipCriteriaList;
    }

    public void setIpCriteriaList(List<SaveIpCriteriaRequestDTO> ipCriteriaList) {
        this.ipCriteriaList = ipCriteriaList;
    }    
}
