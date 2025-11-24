// LINT_TAG FD28C367834B517190C12245B7FF7B5B7A64FD6E3848ACAE4E2964D30A907E58
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import lombok.AllArgsConstructor;

@AllArgsConstructor
public class StgWorkOrderRouteHeader extends StgMasterBase {
    private long workOrderRouteHeaderId;
    private String workOrder;
    private String routingRevision;  // TFS-2506375: Renamed from mrpRouteRev
    private String templateRouteCodeUsed;
    private Long templateRouteRevUsed;
    private Long templateRouteNumberUsed;
    private String workOrderStatus;

    public StgWorkOrderRouteHeader() {
    }

    public long getWorkOrderRouteHeaderId() {
        return workOrderRouteHeaderId;
    }

    public void setWorkOrderRouteHeaderId(long workOrderRouteHeaderId) {
        this.workOrderRouteHeaderId = workOrderRouteHeaderId;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    // TFS-2506375: Renamed from getMrpRouteRev/setMrpRouteRev
    public String getRoutingRevision() {
        return routingRevision;
    }

    public void setRoutingRevision(String routingRevision) {
        this.routingRevision = routingRevision;
    }

    public String getTemplateRouteCodeUsed() {
        return templateRouteCodeUsed;
    }

    public void setTemplateRouteCodeUsed(String templateRouteCodeUsed) {
        this.templateRouteCodeUsed = templateRouteCodeUsed;
    }

    public Long getTemplateRouteRevUsed() {
        return templateRouteRevUsed;
    }

    public void setTemplateRouteRevUsed(Long templateRouteRevUsed) {
        this.templateRouteRevUsed = templateRouteRevUsed;
    }

    public Long getTemplateRouteNumberUsed() {
        return templateRouteNumberUsed;
    }

    public void setTemplateRouteNumberUsed(Long templateRouteNumberUsed) {
        this.templateRouteNumberUsed = templateRouteNumberUsed;
    }

    public String getWorkOrderStatus() {
        return workOrderStatus;
    }

    public void setWorkOrderStatus(String workOrderStatus) {
        this.workOrderStatus = workOrderStatus;
    }

    @Override
    public String toString() {
        return "StgWorkOrderRouteHeader{" +
                "workOrderRouteHeaderId=" + workOrderRouteHeaderId +
                ", workOrder='" + workOrder + '\'' +
                ", routingRevision='" + routingRevision + '\'' +  // TFS-2506375: Renamed from mrpRouteRev
                ", templateRouteCodeUsed='" + templateRouteCodeUsed + '\'' +
                ", templateRouteRevUsed=" + templateRouteRevUsed +
                ", templateRouteNumberUsed=" + templateRouteNumberUsed +
                ", workOrderStatus='" + workOrderStatus + '\'' +
                '}';
    }
}
