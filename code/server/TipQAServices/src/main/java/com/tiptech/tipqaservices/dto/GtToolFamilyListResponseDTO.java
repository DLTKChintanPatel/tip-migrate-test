// LINT_TAG C12D7D5EA965CB331C6B06319D36E08A60D2E89308AEDEB46D3574665A52FA75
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
