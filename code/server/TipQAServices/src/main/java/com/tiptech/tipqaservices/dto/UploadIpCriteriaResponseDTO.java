// LINT_TAG BC9E618F2845ADA70C9A8020B1D38DF638CBF1F5FC81E63F1633126C973AA30F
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
