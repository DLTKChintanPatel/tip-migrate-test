// LINT_TAG 6529A60774DE788B053E789559CD1C31254C6E6C93543C5B435781032B1331A2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;


import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RouteCodeDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class FindFormRouteCodeResponseDTO extends BaseDTO{
    
    private List<RouteCodeDTO> routeCodeList;

    public List<RouteCodeDTO> getRouteCodeList() {
        return routeCodeList;
    }

    public void setRouteCodeList(List<RouteCodeDTO> routeCodeList) {
        this.routeCodeList = routeCodeList;
    }
}
