// LINT_TAG B929035C8B222BC8BA0B4738F6B4B682D0606A892D1C9B262F57DF7B3271361A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author rs
 */
public class CaProcessReportSetupResponse extends BaseDTO {
    private List<String> reportTypeList = new ArrayList<>();

    public List<String> getReportTypeList() {
        return reportTypeList;
    }

    public void setReportTypeList(List<String> reportTypeList) {
        this.reportTypeList = reportTypeList;
    }
    
    public void addReportTypeList(String reportTypeList) {
        this.reportTypeList.add(reportTypeList);
    }
}
