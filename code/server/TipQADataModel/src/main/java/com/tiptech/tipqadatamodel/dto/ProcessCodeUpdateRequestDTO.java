// LINT_TAG 466D278CB7D8EB04C26E5EB1CF1CCC980B1B37153C8463476DDF8C62A5187CEB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GProcessCodes;



/**
 *
 * @author rs
 */
public class ProcessCodeUpdateRequestDTO extends BaseRequestDTO{
    private GProcessCodes processRecord;
    private boolean isNew;

    public GProcessCodes getProcessRecord() {
        return processRecord;
    }

    public void setProcessRecord(GProcessCodes processRecord) {
        this.processRecord = processRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
