/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GDashboardChart;
import java.io.Serializable;

import java.util.List;
import java.util.Map;

/**
 *
 * @author prashant
 */
public class ChartDTO extends BaseDTO implements Serializable {
    private String userType;
    private List<GDashboardChart> prefDetails;

    public String getUserType() {
        return userType;
    }

    public void setUserType(String userType) {
        this.userType = userType;
    }

    public List<GDashboardChart> getPrefDetails() {
        return prefDetails;
    }

    public void setPrefDetails(List<GDashboardChart> prefDetails) {
        this.prefDetails = prefDetails;
    }
    
}
