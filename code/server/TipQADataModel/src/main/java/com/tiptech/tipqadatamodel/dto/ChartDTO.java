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
    private List<DashboardResponseDTO> prefDetails;

    private String chartId;
    private String chartName;
    private String xAxisLabel;
    private String yAxisLabel;
    private String xAxisField;
    private String yAxisField;
    
    public String getUserType() {
        return userType;
    }

    public void setUserType(String userType) {
        this.userType = userType;
    }

    public List<DashboardResponseDTO> getPrefDetails() {
        return prefDetails;
    }

    public void setPrefDetails(List<DashboardResponseDTO> prefDetails) {
        this.prefDetails = prefDetails;
    }
    
    
}
