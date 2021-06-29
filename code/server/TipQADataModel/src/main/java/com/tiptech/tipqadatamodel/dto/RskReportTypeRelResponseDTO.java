// LINT_TAG AAC98400308D07524C4FAC74704D4B78BF597910878C7968553941C5A4C475A8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaProcessReport;
import com.tiptech.tipqadatamodel.domain.CaTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.RskProcessReport;
import com.tiptech.tipqadatamodel.domain.RskTypeRptTypeRel;

import java.util.List;

/**
 *
 * @author rs
 */
public class RskReportTypeRelResponseDTO extends BaseDTO {
    private List<RskTypeRptTypeRel> rskTypeReportTypeRelList;
    private RskTypeRptTypeRel rskTypeReportTypeRelRecord;
    private List<RskProcessReport> rskReportTypeList;

    public List<RskTypeRptTypeRel> getRskTypeReportTypeRelList() {
        return rskTypeReportTypeRelList;
    }

    public void setRskTypeReportTypeRelList(List<RskTypeRptTypeRel> rskTypeReportTypeRelList) {
        this.rskTypeReportTypeRelList = rskTypeReportTypeRelList;
    }

    public RskTypeRptTypeRel getRskTypeReportTypeRelRecord() {
        return rskTypeReportTypeRelRecord;
    }

    public void setRskTypeReportTypeRelRecord(RskTypeRptTypeRel rskTypeReportTypeRelRecord) {
        this.rskTypeReportTypeRelRecord = rskTypeReportTypeRelRecord;
    }

    public List<RskProcessReport> getRskReportTypeList() {
        return rskReportTypeList;
    }

    public void setRskReportTypeList(List<RskProcessReport> rskReportTypeList) {
        this.rskReportTypeList = rskReportTypeList;
    }
    
}
