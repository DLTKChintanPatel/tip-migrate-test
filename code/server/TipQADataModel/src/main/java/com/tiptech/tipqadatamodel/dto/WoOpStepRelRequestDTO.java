// LINT_TAG 82FAA3B2CA3B5ED75F70953DCDF8AA95014E8DFF57947E4956C3BA974C598C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class WoOpStepRelRequestDTO extends BaseRequestDTO{
    private String workOrder;
    private Long auditTrailRevision;
    private List<String> launchExternalTypeList;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public Long getAuditTrailRevision() {
        return auditTrailRevision;
    }

    public void setAuditTrailRevision(Long auditTrailRevision) {
        this.auditTrailRevision = auditTrailRevision;
    }

    public List<String> getLaunchExternalTypeList() {
        return launchExternalTypeList;
    }

    public void setLaunchExternalTypeList(List<String> launchExternalTypeList) {
        this.launchExternalTypeList = launchExternalTypeList;
    }
}
