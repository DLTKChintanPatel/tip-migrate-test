package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class SerialReworkScrapResponseDTO extends BaseDTO{
    private Boolean scrapped;
    private Boolean rework;
    private Boolean destroyed;
    private List<String> serialNumberList;

    public Boolean getScrapped() {
        return scrapped;
    }

    public void setScrapped(Boolean scrapped) {
        this.scrapped = scrapped;
    }

    public Boolean getRework() {
        return rework;
    }

    public void setRework(Boolean rework) {
        this.rework = rework;
    }

    public List<String> getSerialNumberList() {
        return serialNumberList;
    }

    public void setSerialNumberList(List<String> serialNumberList) {
        this.serialNumberList = serialNumberList;
    }


    public Boolean getDestroyed() {
        return destroyed;
    }

    public void setDestroyed(Boolean destroyed) {
        this.destroyed = destroyed;
    }
    
    
}
