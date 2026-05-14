// LINT_TAG FD28C367834B517190C12245B7FF7B5B7A64FD6E3848ACAE4E2964D30A907E58
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import lombok.AllArgsConstructor;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@AllArgsConstructor
@Entity
@Table(name = "STG_WORK_ORDER_ROUTE_HEADER")
public class StgWorkOrderRouteHeader extends StgMasterBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "WORK_ORDER_ROUTE_HEADER_ID")
    private long workOrderRouteHeaderId;
    @Column(name = "WORK_ORDER", nullable = false, length = 50)
    private String workOrder;
    private String routingRevision;  // TFS-2506375: Renamed from mrpRouteRev
    @Column(name = "TEMPLATE_ROUTE_CODE_USED", length = 50)
    private String templateRouteCodeUsed;
    @Column(name = "TEMPLATE_ROUTE_REV_USED")
    private Long templateRouteRevUsed;
    @Column(name = "TEMPLATE_ROUTE_NUMBER_USED", nullable = false)
    private Long templateRouteNumberUsed;
    @Column(name = "WORK_ORDER_STATUS", nullable = false, length = 3)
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