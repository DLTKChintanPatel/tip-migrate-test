/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.LowerLevelAuditTrailDTO;
import java.util.List;

/**
 *
 * @author Kasim
 */
public class TraceableConfigurationLowerLevelAuditTrailRepsonseDTO extends BaseDTO {

    List<LowerLevelAuditTrailDTO> lowerLevelHistList;

    public List<LowerLevelAuditTrailDTO> getLowerLevelHistList() {
        return lowerLevelHistList;
    }

    public void setLowerLevelHistList(List<LowerLevelAuditTrailDTO> lowerLevelHistList) {
        this.lowerLevelHistList = lowerLevelHistList;
    }

}
