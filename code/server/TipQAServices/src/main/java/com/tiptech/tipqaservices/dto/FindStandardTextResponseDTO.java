/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GStandardText;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class FindStandardTextResponseDTO extends BaseDTO{
   private List<GStandardText> objectiveComments;

    public List<GStandardText> getObjectiveComments() {
        return objectiveComments;
    }

    public void setObjectiveComments(List<GStandardText> objectiveComments) {
        this.objectiveComments = objectiveComments;
    }
}
