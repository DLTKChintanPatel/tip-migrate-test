/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GRouteOperationSteps;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class RoutingUpdateRequestDTO extends BaseRequestDTO{
    private boolean isNew;
    private GRouteCode routeCode;
    private List<GRouteOperationSteps> operationSteps;

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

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
