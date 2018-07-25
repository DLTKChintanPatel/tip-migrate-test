/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Kasim
 */
public class UpdateSnUpperLevelResponseDTO extends BaseDTO{

    private SnUpperLevel snUpperLevel;
    private String upperLevelComments;

    public SnUpperLevel getSnUpperLevel() {
        return snUpperLevel;
    }

    public void setSnUpperLevel(SnUpperLevel snUpperLevel) {
        this.snUpperLevel = snUpperLevel;
    }

    public String getUpperLevelComments() {
        return upperLevelComments;
    }

    public void setUpperLevelComments(String upperLevelComments) {
        this.upperLevelComments = upperLevelComments;
    }
}
