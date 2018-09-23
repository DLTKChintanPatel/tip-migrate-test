// LINT_TAG 564227081F43C5F4FED458C56EA80FEE251407AF636B031D5CD3252C6A50E0EA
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
