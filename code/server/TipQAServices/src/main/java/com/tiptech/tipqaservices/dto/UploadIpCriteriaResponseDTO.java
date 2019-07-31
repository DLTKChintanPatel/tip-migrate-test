// LINT_TAG 912049DD604A4727EE2A9A08F9E94F42F10D3F7C51E82D6F662C372FF975F063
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
