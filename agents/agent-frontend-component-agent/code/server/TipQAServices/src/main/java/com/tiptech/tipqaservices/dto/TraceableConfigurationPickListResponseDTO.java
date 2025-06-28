//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import java.util.ArrayList;
import java.util.List;

public class TraceableConfigurationPickListResponseDTO extends UserLoginResponseDTO {

    private List<String> heatCodeList;
    private List<String> serialNumberList;
    private List<String> lotCodeList;

    public TraceableConfigurationPickListResponseDTO() {
        heatCodeList = new ArrayList();
        serialNumberList = new ArrayList();
        lotCodeList = new ArrayList();
    }

    public List<String> getHeatCodeList() {
        return heatCodeList;
    }

    public void setHeatCodeList(List<String> heatCodeList) {
        this.heatCodeList = heatCodeList;
    }

    public List<String> getSerialNumberList() {
        return serialNumberList;
    }

    public void setSerialNumberList(List<String> serialNumberList) {
        this.serialNumberList = serialNumberList;
    }

    public List<String> getLotCodeList() {
        return lotCodeList;
    }

    public void setLotCodeList(List<String> lotCodeList) {
        this.lotCodeList = lotCodeList;
    }
}
