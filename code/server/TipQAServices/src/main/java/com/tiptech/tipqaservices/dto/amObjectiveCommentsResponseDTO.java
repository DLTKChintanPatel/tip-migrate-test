/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmObjComments;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class amObjectiveCommentsResponseDTO extends BaseDTO{
    
    private List<AmObjComments> ObjectiveComments;

    public List<AmObjComments> getObjectiveComments() {
        return ObjectiveComments;
    }

    public void setObjectiveComments(List<AmObjComments> ObjectiveComments) {
        this.ObjectiveComments = ObjectiveComments;
    } 
}
