/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.OpenWOWaitingOperationRoutingRecordResponseDTO;
import com.tiptech.tipqadatamodel.dto.RouteCodeTemplateResponseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class RouteCodeTemplateAndOpenWOWaitingOperationRoutingRecordListResponseDTO extends BaseDTO{
    private List<OpenWOWaitingOperationRoutingRecordResponseDTO> openWOWaitingOperationRoutingList;
    private List<RouteCodeTemplateResponseDTO> routeCodeTemplateList;

    public List<OpenWOWaitingOperationRoutingRecordResponseDTO> getOpenWOWaitingOperationRoutingList() {
        return openWOWaitingOperationRoutingList;
    }

    public void setOpenWOWaitingOperationRoutingList(List<OpenWOWaitingOperationRoutingRecordResponseDTO> openWOWaitingOperationRoutingList) {
        this.openWOWaitingOperationRoutingList = openWOWaitingOperationRoutingList;
    }

    public List<RouteCodeTemplateResponseDTO> getRouteCodeTemplateList() {
        return routeCodeTemplateList;
    }

    public void setRouteCodeTemplateList(List<RouteCodeTemplateResponseDTO> routeCodeTemplateList) {
        this.routeCodeTemplateList = routeCodeTemplateList;
    }
    
    
    
    
}
