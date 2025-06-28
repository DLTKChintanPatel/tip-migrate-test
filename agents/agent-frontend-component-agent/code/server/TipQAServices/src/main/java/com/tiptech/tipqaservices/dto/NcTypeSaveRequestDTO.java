// LINT_TAG E0425FE4320D7FBF3CAE391FBBF2C92731C5C476FC4A33B95588A97F67ECAA78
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
