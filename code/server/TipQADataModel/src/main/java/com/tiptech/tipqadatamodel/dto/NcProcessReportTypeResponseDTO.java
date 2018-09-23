// LINT_TAG CA3CF58E5E29D0D674102339AD256B81AB9D5A9C8AE092EEE7C248C03B712862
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
