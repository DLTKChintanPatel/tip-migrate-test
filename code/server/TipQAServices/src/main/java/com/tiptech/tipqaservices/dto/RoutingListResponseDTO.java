/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RoutingListDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class RoutingListResponseDTO extends BaseDTO{
    private List<RoutingListDTO> routeList;
    private Long totalCount; 

    public List<RoutingListDTO> getRouteList() {
        return routeList;
    }

    public void setRouteList(List<RoutingListDTO> routeList) {
        this.routeList = routeList;
    }

    public Long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(Long totalCount) {
        this.totalCount = totalCount;
    }
}
