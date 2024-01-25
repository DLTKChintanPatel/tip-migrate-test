// LINT_TAG 682AF61ECE9EDC6D7877444C724807DF1DB43FB605C809522425B20A86822761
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
import com.tiptech.tipqadatamodel.dto.ManufacturingPlanDTO;

import java.util.List;

/**
 *
 * @author rs
 */
public class RoutingUpdateResponseDTO extends BaseDTO{
    private GRouteCode routeCode;
    private List<GRouteOperationSteps> operationSteps;
    private GManufacturingPlan duplicatePlanDetails;
    private ManufacturingPlanDTO updatedPlan;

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

    public ManufacturingPlanDTO getUpdatedPlan() {
        return updatedPlan;
    }

    public void setUpdatedPlan(ManufacturingPlanDTO updatedPlan) {
        this.updatedPlan = updatedPlan;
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
