/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.LowerLevelResponseDTO;
import java.util.List;

/**
 *
 * @author Kasim
 */
public class TraceableConfigurationLowerLevelAuditTrailRepsonseDTO extends BaseDTO {

    List<LowerLevelResponseDTO> lowerLevelHistList;

    public List<LowerLevelResponseDTO> getLowerLevelHistList() {
        return lowerLevelHistList;
    }

    public void setLowerLevelHistList(List<LowerLevelResponseDTO> lowerLevelHistList) {
        this.lowerLevelHistList = lowerLevelHistList;
    }

}
