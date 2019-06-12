// LINT_TAG 275FD62F070F54772F4ACD37219A8AD01C705B731FD85C74DE80E7E0EB5BFBB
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
