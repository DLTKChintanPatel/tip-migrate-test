package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NCCAPopup;

import java.util.List;

public class TipPopupResponseDTO extends BaseDTO {

    private String moduleType;

    private List<NCCAPopup> ncCaPopupList;

    private long popupId;

    public List<NCCAPopup> getNcCaPopupList() {
        return ncCaPopupList;
    }

    public void setNcCaPopupList(List<NCCAPopup> ncCaPopupList) {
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
}
