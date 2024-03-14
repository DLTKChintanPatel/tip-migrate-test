/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GOperation;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class RouteCodeTemplateListUpdateDTO extends BaseDTO{
    private List<RouteCodeTemplateResponseDTO> routeCodeTemplateList;
    private GOperation operationRecord;

    public List<RouteCodeTemplateResponseDTO> getRouteCodeTemplateList() {
        return routeCodeTemplateList;
    }

    public void setRouteCodeTemplateList(List<RouteCodeTemplateResponseDTO> routeCodeTemplateList) {
        this.routeCodeTemplateList = routeCodeTemplateList;
    }

    public GOperation getOperationRecord() {
        return operationRecord;
    }

    public void setOperationRecord(GOperation operationRecord) {
        this.operationRecord = operationRecord;
    }
    
    
}
