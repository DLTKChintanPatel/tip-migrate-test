// LINT_TAG A1630FBB0FF8FECF4E2E7773641992F432E8516FED1FE6DEA33EE54EA91A417
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GtTestStaionAuditTrailResponseDTO extends BaseDTO{
    private List<GtTestStaionAuditTrailObj> testStationAuditTrailList;

    public List<GtTestStaionAuditTrailObj> getTestStationAuditTrailList() {
        return testStationAuditTrailList;
    }

    public void setTestStationAuditTrailList(List<GtTestStaionAuditTrailObj> testStationAuditTrailList) {
        this.testStationAuditTrailList = testStationAuditTrailList;
    }
    
    
}
