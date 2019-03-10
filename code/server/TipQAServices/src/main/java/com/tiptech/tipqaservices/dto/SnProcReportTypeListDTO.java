/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnDevHistRpt;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SnProcReportTypeListDTO extends BaseDTO{
    private List<SnDevHistRpt> reportTypeList;

    public List<SnDevHistRpt> getReportTypeList() {
        return reportTypeList;
    }

    public void setReportTypeList(List<SnDevHistRpt> reportTypeList) {
        this.reportTypeList = reportTypeList;
    }
    
    
}
