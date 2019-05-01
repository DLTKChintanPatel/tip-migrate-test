// LINT_TAG ED66160CC6ED7B2B25020ECEA7E733A2555CE829AD0DD295D9D64EDB643222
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
