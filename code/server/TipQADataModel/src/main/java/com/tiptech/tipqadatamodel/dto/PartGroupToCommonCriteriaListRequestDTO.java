// LINT_TAG 44C7F2D13202035240BCBA0F374BDCCCE04DB2118431A89D1501FBD1DAFC3006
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
public class PartGroupToCommonCriteriaListRequestDTO extends BaseDTO{
    List<PartGroupToCommonCriteriaRequestDTO> pgToCritList;

    public List<PartGroupToCommonCriteriaRequestDTO> getPgToCritList() {
        return pgToCritList;
    }

    public void setPgToCritList(List<PartGroupToCommonCriteriaRequestDTO> pgToCritList) {
        this.pgToCritList = pgToCritList;
    }
    
}
