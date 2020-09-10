// LINT_TAG 32EA869FE6649233321CB8C614C2387B8F5F6D4AD1C72EEE53B29209AFFCA15F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ApqProcessReportFullDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

/**
 *
 * @author tab
 */
public class ApqProcessReportListResponseDTO extends BaseDTO{
    List<ApqProcessReportFullDTO> apqProcessReportList;

    public List<ApqProcessReportFullDTO> getApqProcessReportList() {
        return apqProcessReportList;
    }

    public void setApqProcessReportList(List<ApqProcessReportFullDTO> apqProcessReportList) {
        this.apqProcessReportList = apqProcessReportList;
    }
}
