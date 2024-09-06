package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NcCaPopup;
import com.tiptech.tipqadatamodel.domain.NcPopup;
import com.tiptech.tipqadatamodel.domain.NcDisPopup;
import com.tiptech.tipqadatamodel.domain.NcConclusionPopup;

import java.util.List;

public class TipPopupRequestResponseDTO extends BaseDTO {

    private String moduleType;
    private List<NcCaPopup> ncCaPopupList;
    private List<NcDisPopup> ncDisPopupList;
    private List<NcPopup> ncPopupList;
    private List<NcConclusionPopup> ncConclusionPopupList;

    private long popupId;

    public List<NcCaPopup> getNcCaPopupList() {
        return ncCaPopupList;
    }

    public void setNcCaPopupList(List<NcCaPopup> ncCaPopupList) {
        this.ncCaPopupList = ncCaPopupList;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public long getPopupId() {
        return popupId;
    }

    public void setPopupId(long popupId) {
        this.popupId = popupId;
    }

    public List<NcPopup> getNcPopupList() {
        return ncPopupList;
    }

    public void setNcPopupList(List<NcPopup> ncPopupList) {
        this.ncPopupList = ncPopupList;
    }

    public List<NcDisPopup> getNcDisPopupList() {
        return ncDisPopupList;
    }

    public void setNcDisPopupList(List<NcDisPopup> ncDisPopupList) {
        this.ncDisPopupList = ncDisPopupList;
    }

    public List<NcConclusionPopup> getNcConclusionPopupList() {
        return ncConclusionPopupList;
    }

    public void setNcConclusionPopupList(List<NcConclusionPopup> ncConclusionPopupList) {
        this.ncConclusionPopupList = ncConclusionPopupList;
    }
}
