// LINT_TAG A7034E004798A74BE280B05E1F9016352DF0E5A99485BD817FC10DB04579C65C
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
