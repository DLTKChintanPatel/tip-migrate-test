/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author aef
 */
public class OperationDefectRelationListResponseDTO extends BaseDTO{
    List<OperationDefectRelationDTO> defectList;

    public List<OperationDefectRelationDTO> getDefectList() {
        return defectList;
    }

    public void setDefectList(List<OperationDefectRelationDTO> defectList) {
        this.defectList = defectList;
    }
        
}
