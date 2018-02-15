/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class SupplierDashboardReponseDTO extends BaseDTO{
    
    private List<DashboardSummaryBySupplierDTO> ratingSummary;

    public List<DashboardSummaryBySupplierDTO> getRatingSummary() {
        return ratingSummary;
    }

    public void setRatingSummary(List<DashboardSummaryBySupplierDTO> ratingSummary) {
        this.ratingSummary = ratingSummary;
    }

}
