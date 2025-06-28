/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SnUpperLevelAuditTrailDTO;
import java.util.List;

/**
 *
 * @author Kasim
 */
public class TraceableConfigurationUpperLevelAuditTrailRepsonseDTO extends BaseDTO {

    private List<SnUpperLevelAuditTrailDTO> upperLevelHistList;

    public List<SnUpperLevelAuditTrailDTO> getUpperLevelHistList() {
        return upperLevelHistList;
    }

    public void setUpperLevelHistList(List<SnUpperLevelAuditTrailDTO> upperLevelHistList) {
        this.upperLevelHistList = upperLevelHistList;
    }

}
