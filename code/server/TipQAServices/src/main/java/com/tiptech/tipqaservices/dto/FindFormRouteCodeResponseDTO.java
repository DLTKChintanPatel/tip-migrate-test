/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;


import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class FindFormRouteCodeResponseDTO extends BaseDTO{
    
    private List<GRouteCode> routeCodeList;

    public List<GRouteCode> getRouteCodeList() {
        return routeCodeList;
    }

    public void setRouteCodeList(List<GRouteCode> routeCodeList) {
        this.routeCodeList = routeCodeList;
    }

}
