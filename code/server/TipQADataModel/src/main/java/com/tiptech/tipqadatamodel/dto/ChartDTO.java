// LINT_TAG BC2C5305FB7A52E6453C2162EBEE8ED00797778DC644BBDB1E68CDD1A2B19EA7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.io.Serializable;

import java.util.List;

/**
 *
 * @author prashant
 */
public class ChartDTO extends BaseDTO implements Serializable {
    private String userType;
    private List<DashboardResponseDTO> prefDetails;

    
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
