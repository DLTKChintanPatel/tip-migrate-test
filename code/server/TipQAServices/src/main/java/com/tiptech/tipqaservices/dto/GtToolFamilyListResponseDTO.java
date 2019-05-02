// LINT_TAG 38AC227E808933AEDE88E5BDD8554B1AC72264208612DE29AD22A0EFC6980899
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
