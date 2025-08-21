package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NcDeviceHistoryPopup;
import com.tiptech.tipqadatamodel.domain.Nonconform;

import java.util.List;

public class NcIdentificationReportDTO extends Nonconform {
    private Long popupId;
    private List<NcDeviceHistoryPopup> ncDeviceHistoryPopupList;

    public Long getPopupId() {
        return popupId;
    }

    public void setPopupId(Long popupId) {
        this.popupId = popupId;
    }

    public List<NcDeviceHistoryPopup> getNcDeviceHistoryPopupList() {
        return ncDeviceHistoryPopupList;
    }

    public void setNcDeviceHistoryPopupList(List<NcDeviceHistoryPopup> ncDeviceHistoryPopupList) {
        this.ncDeviceHistoryPopupList = ncDeviceHistoryPopupList;
    }
}
