// LINT_TAG BB3588A502F413BFF5B49B18359DC1183699E31C7261D3A42C7AE6D3A015F6F1
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChProcessReportFullDTO;


public class ChProcessReportUpdateSaveRequestDTO extends BaseRequestDTO{
    private ChProcessReportFullDTO chProcessReport;
    private boolean isNew;
    private boolean isDeleting;

    public void setChProcessReport(ChProcessReportFullDTO chProcessReport) {
        this.chProcessReport = chProcessReport;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

    public ChProcessReportFullDTO getChProcessReport() {
        return chProcessReport;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }
}
