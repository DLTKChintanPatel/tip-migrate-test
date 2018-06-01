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
    List<OperationDefectRelationDTO> defectRelationList;

    public List<OperationDefectRelationDTO> getDefectRelationList() {
        return defectRelationList;
    }

    public void setDefectRelationList(List<OperationDefectRelationDTO> defectList) {
        this.defectRelationList = defectList;
    }
        
}
