// LINT_TAG B71572585A3992A3358C7A5F01AD2838D47290CAA69204FCC87B1E7A689A197F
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
    List<SaveIpCriteriaRequestDTO> ipCriteriaList;

    public List<SaveIpCriteriaRequestDTO> getIpCriteriaList() {
        return ipCriteriaList;
    }

    public void setIpCriteriaList(List<SaveIpCriteriaRequestDTO> ipCriteriaList) {
        this.ipCriteriaList = ipCriteriaList;
    }    
}
