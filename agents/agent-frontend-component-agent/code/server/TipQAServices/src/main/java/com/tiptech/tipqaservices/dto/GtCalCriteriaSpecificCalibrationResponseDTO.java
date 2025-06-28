// LINT_TAG E9725591513194E79F28AB7F5B4CD8C34932A2574BC1ABE99D5DF819D664B2D0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtCalCriteria;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author CSD5596
 */
public class GtCalCriteriaSpecificCalibrationResponseDTO extends BaseDTO{

    private GtCalCriteria gtCalCriteria;
    List<GtCalCriteria> gtCalCriteriaList;

    public List<GtCalCriteria> getGtCalCriteriaList() {
        return gtCalCriteriaList;
    }

    public void setGtCalCriteriaList(List<GtCalCriteria> gtCalCriteriaList) {
        this.gtCalCriteriaList = gtCalCriteriaList;
    }
    

    public GtCalCriteria getGtCalCriteria() {
        return gtCalCriteria;
    }

    public void setGtCalCriteria(GtCalCriteria gtCalCriteria) {
        this.gtCalCriteria = gtCalCriteria;
    }
    

}