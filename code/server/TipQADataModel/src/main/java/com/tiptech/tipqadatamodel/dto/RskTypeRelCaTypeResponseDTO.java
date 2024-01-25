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
import com.tiptech.tipqadatamodel.domain.RskTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.RskTypeRptTypeRel;

import java.util.List;

/**
 *
 * @author rs
 */
public class RskTypeRelCaTypeResponseDTO extends BaseDTO {
    private List<RskTypeCaTypeRel> rskTypeCaTypeRelList;
    private RskTypeCaTypeRel RskTypeCaTypeRelRecord;
    private List<RskProcessReport> rskReportTypeList;

    public List<RskTypeCaTypeRel> getRskTypeCaTypeRelList() {
        return rskTypeCaTypeRelList;
    }

    public void setRskTypeCaTypeRelList(List<RskTypeCaTypeRel> rskTypeCaTypeRelList) {
        this.rskTypeCaTypeRelList = rskTypeCaTypeRelList;
    }

    public RskTypeCaTypeRel getRskTypeCaTypeRelRecord() {
        return RskTypeCaTypeRelRecord;
    }

    public void setRskTypeCaTypeRelRecord(RskTypeCaTypeRel rskTypeCaTypeRelRecord) {
        RskTypeCaTypeRelRecord = rskTypeCaTypeRelRecord;
    }

    public List<RskProcessReport> getRskReportTypeList() {
        return rskReportTypeList;
    }

    public void setRskReportTypeList(List<RskProcessReport> rskReportTypeList) {
        this.rskReportTypeList = rskReportTypeList;
    }
}
