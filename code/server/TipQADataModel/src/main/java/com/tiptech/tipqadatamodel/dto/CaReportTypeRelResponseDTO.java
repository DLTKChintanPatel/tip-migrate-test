// LINT_TAG AAC98400308D07524C4FAC74704D4B78BF597910878C7968553941C5A4C475A8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaProcessReport;
import com.tiptech.tipqadatamodel.domain.CaTypeRptTypeRel;
import java.util.List;

/**
 *
 * @author rs
 */
public class CaReportTypeRelResponseDTO extends BaseDTO {
    private List<CaTypeRptTypeRel> caTypeReportTypeRelList;
    private CaTypeRptTypeRel caTypeReportTypeRelRecord;
    private List<CaProcessReport> caReportTypeList;

    public List<CaTypeRptTypeRel> getCaTypeReportTypeRelList() {
        return caTypeReportTypeRelList;
    }

    public void setCaTypeReportTypeRelList(List<CaTypeRptTypeRel> caTypeReportTypeRelList) {
        this.caTypeReportTypeRelList = caTypeReportTypeRelList;
    }

    public CaTypeRptTypeRel getCaTypeReportTypeRelRecord() {
        return caTypeReportTypeRelRecord;
    }

    public void setCaTypeReportTypeRelRecord(CaTypeRptTypeRel caTypeReportTypeRelRecord) {
        this.caTypeReportTypeRelRecord = caTypeReportTypeRelRecord;
    }

    public List<CaProcessReport> getCaReportTypeList() {
        return caReportTypeList;
    }

    public void setCaReportTypeList(List<CaProcessReport> caReportTypeList) {
        this.caReportTypeList = caReportTypeList;
    }
    
}
