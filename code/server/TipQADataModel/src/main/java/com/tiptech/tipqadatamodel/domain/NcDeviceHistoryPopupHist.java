package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "NC_DEVICE_HISTORY_POPUP_HIST")
public class NcDeviceHistoryPopupHist extends NcDeviceHistoryPopup {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "NC_DEVICE_HISTORY_POP_HIST_PK")
    private long ncDeviceHistoryPopHistPk;

    public long getNcDeviceHistoryPopHistPk() {
        return ncDeviceHistoryPopHistPk;
    }

    public void setNcDeviceHistoryPopHistPk(long ncDeviceHistoryPopHistPk) {
        this.ncDeviceHistoryPopHistPk = ncDeviceHistoryPopHistPk;
    }
}