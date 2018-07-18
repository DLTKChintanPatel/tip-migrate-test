/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GRouteOperationSteps;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RoutingListDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class RoutingUpdateResponseDTO extends BaseDTO{
    private GRouteCode routeCode;
    private List<GRouteOperationSteps> operationSteps;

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
}
