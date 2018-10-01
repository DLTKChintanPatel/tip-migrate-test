/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetNcTypeToNcProcessReportTypeResponseDTO extends BaseDTO{
    private List<GetNcTypeToNcProcessReportTypeDTO> ncTypeToNcProcessReportList;

    public List<GetNcTypeToNcProcessReportTypeDTO> getNcTypeToNcProcessReportList() {
        return ncTypeToNcProcessReportList;
    }

    public void setNcTypeToNcProcessReportList(List<GetNcTypeToNcProcessReportTypeDTO> ncTypeToNcProcessReportList) {
        this.ncTypeToNcProcessReportList = ncTypeToNcProcessReportList;
    }
    
}
