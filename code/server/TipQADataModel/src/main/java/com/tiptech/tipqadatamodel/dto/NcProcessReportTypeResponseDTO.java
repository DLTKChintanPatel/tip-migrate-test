// LINT_TAG F38039D636894F9D54B268031EB382DE3ED4AD18146D7EC3E5A7C5C375DD3639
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
