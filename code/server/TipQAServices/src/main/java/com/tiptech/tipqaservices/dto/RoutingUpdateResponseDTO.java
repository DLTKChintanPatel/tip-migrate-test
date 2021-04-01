// LINT_TAG FFBDFAAC3AA696C0EBBF0ABA87A34F05B61A79A52465B1034ED8A4378EDC95F0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GManufacturingPlan;
import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GRouteOperationSteps;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class RoutingUpdateResponseDTO extends BaseDTO{
    private GRouteCode routeCode;
    private List<GRouteOperationSteps> operationSteps;
    private GManufacturingPlan duplicatePlanDetails;

    public GRouteCode getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(GRouteCode routeCode) {
        this.routeCode = routeCode;
    }

    public List<GRouteOperationSteps> getOperationSteps() {
        return operationSteps;
    }

    public void setOperationSteps(List<GRouteOperationSteps> operationSteps) {
        this.operationSteps = operationSteps;
    }

    public GManufacturingPlan getDuplicatePlanDetails() {
        return duplicatePlanDetails;
    }

    public void setDuplicatePlanDetails(GManufacturingPlan duplicatePlanDetails) {
        this.duplicatePlanDetails = duplicatePlanDetails;
    }

    @Override
    public String toString() {
        return "RoutingUpdateResponseDTO{" +
                "routeCode=" + routeCode +
                ", operationSteps=" + operationSteps +
                ", duplicatePlanDetails=" + duplicatePlanDetails +
                '}';
    }
}
