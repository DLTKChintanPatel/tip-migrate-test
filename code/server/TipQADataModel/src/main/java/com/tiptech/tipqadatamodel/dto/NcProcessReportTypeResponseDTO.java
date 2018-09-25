// LINT_TAG F8DD8C2022582E9B413865BDA4D362AEA6F2735676830666C59B34B66BE0AF89
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NcProcessReport;
import java.util.List;

/**
 *
 * @author rs
 */
public class NcProcessReportTypeResponseDTO extends BaseDTO{
    private NcProcessReport processRecord;
    private List<String> typeList;

    public List<String> getTypeList() {
        return typeList;
    }

    public void setTypeList(List<String> typeList) {
        this.typeList = typeList;
    }

    public NcProcessReport getProcessRecord() {
        return processRecord;
    }

    public void setProcessRecord(NcProcessReport processRecord) {
        this.processRecord = processRecord;
    }
}
