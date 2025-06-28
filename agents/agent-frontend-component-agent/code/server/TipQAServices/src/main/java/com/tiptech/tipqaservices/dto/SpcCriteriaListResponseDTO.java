// LINT_TAG D6203D7B2D6678915E49B3BBA869387B80564546089F439EE0F5A29BA55188FA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SpcCriteriaDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class SpcCriteriaListResponseDTO extends BaseDTO {
    private List<SpcCriteriaDTO> spcCriteriaList;

    public List<SpcCriteriaDTO> getSpcCriteriaList() {
        return spcCriteriaList;
    }

    public void setSpcCriteriaList(List<SpcCriteriaDTO> spcCriteriaList) {
        this.spcCriteriaList = spcCriteriaList;
    }
}
