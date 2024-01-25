// LINT_TAG 3AABBCC70A9B0452B63EC6884BFE317E45BD43A873ECA3FB862B4E607693966F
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
public class UploadRiCriteriaResponseDTO extends BaseDTO{
    private List<SaveDeleteRiSpecCritRequestDTO> riCriteriaList;

    public List<SaveDeleteRiSpecCritRequestDTO> getRiCriteriaList() {
        return riCriteriaList;
    }

    public void setRiCriteriaList(List<SaveDeleteRiSpecCritRequestDTO> riCriteriaList) {
        this.riCriteriaList = riCriteriaList;
    }    
}
