// LINT_TAG 749E2373B913F9BABA3F6D4AF616DF9AE78FE04B99CF2C5683B06AB8CAB460DA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcTracePopupDetail;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NcPopup75DetailDataSaveRequestDTO extends NcBaseDTO {
    private List<NcTracePopupDetail> ncTracePopupDetailInfo;
    private boolean isDeleting;

    public List<NcTracePopupDetail> getNcTracePopupDetailInfo() {
        return ncTracePopupDetailInfo;
    }

    public void setNcTracePopupDetailInfo(List<NcTracePopupDetail> ncTracePopupDetailInfo) {
        this.ncTracePopupDetailInfo = ncTracePopupDetailInfo;
    }



    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }
    
    
}
