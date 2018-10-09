// LINT_TAG 98502E271C2ADA1B3F5035D91331607276D00B704CC99298E45BF87003002FF0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author aef
 */
public class NcTypeSaveRequestDTO extends BaseDTO {
    boolean newNcType;
    boolean historyRecord;
    boolean useHistory;
    NcType ncType;

    public boolean isNewNcType() {
        return newNcType;
    }

    public void setNewNcType(boolean newNcType) {
        this.newNcType = newNcType;
    }

    public boolean isHistoryRecord() {
        return historyRecord;
    }

    public void setHistoryRecord(boolean historyRecord) {
        this.historyRecord = historyRecord;
    }

    public boolean isUseHistory() {
        return useHistory;
    }

    public void setUseHistory(boolean useHistory) {
        this.useHistory = useHistory;
    }
    
    

    public NcType getNcType() {
        return ncType;
    }

    public void setNcType(NcType ncType) {
        this.ncType = ncType;
    }
    
}
