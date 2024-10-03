package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.interfaces.PopupReportData;
import java.util.List;

public class PopupReportDTO {
    private Long popupId;
    private List<PopupReportData> popupDataList;

    public PopupReportDTO() {}

    public PopupReportDTO(Long popupId, List<PopupReportData> popupDataList) {
        this.popupId = popupId;
        this.popupDataList = popupDataList;
    }

    public Long getPopupId() {
        return popupId;
    }

    public void setPopupId(Long popupId) {
        this.popupId = popupId;
    }

    public List<PopupReportData> getPopupDataList() {
        return popupDataList;
    }

    public void setPopupDataList(List<PopupReportData> popupDataList) {
        this.popupDataList = popupDataList;
    }
}