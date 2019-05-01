// LINT_TAG 2245F1C897BE041B2125D410F9C0E6FA3DE113EC1601A92B04939E5D15A0666E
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
 * @author Paul
 */
public class GtToolFamilyListResponseDTO extends BaseDTO {

    private List<String> toolFamilyList;

    public GtToolFamilyListResponseDTO() {
    }

    public List<String> getToolFamilyList() {
        return toolFamilyList;
    }

    public void setToolFamilyList(List<String> toolFamilyList) {
        this.toolFamilyList = toolFamilyList;
    }

}
