package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class PopupReportDTO {
    private Long popupId;
    private List<Object> popupDataList;

    public PopupReportDTO() {}

    public PopupReportDTO(Long popupId, List<Object> popupDataList) {
        this.popupId = popupId;
        this.popupDataList = popupDataList;
    }

    public Long getPopupId() {
        return popupId;
    }

    public void setPopupId(Long popupId) {
        this.popupId = popupId;
    }

    public List<Object> getPopupDataList() {
        return popupDataList;
    }

    public void setPopupDataList(List<Object> popupDataList) {
        this.popupDataList = popupDataList;
    }
}