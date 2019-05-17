// LINT_TAG AD5E28C24A317FB15C7342B9EA2462860BBA45CBAE36B0E79076CC83BB4EDE33
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeExtDTO;

/**
 *
 * @author aef
 */
public class NcTypeSaveRequestDTO extends BaseDTO {

    boolean newNcType;
    boolean historyRecord;
    boolean useHistory;
    NcTypeExtDTO ncType;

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

    public NcTypeExtDTO getNcType() {
        return ncType;
    }

    public void setNcType(NcTypeExtDTO ncType) {
        this.ncType = ncType;
    }

}
