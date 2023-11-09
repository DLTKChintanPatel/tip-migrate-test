package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GLocationWorkCenterRel;
import org.springframework.beans.BeanUtils;

public class LocationWorkCenterRelDTO extends GLocationWorkCenterRel {
    private String wcDesc;

    public LocationWorkCenterRelDTO() {
    }

    public LocationWorkCenterRelDTO(GLocationWorkCenterRel gLocationWorkCenterRel, String wcDesc) {
        BeanUtils.copyProperties(gLocationWorkCenterRel, this);
        this.wcDesc = wcDesc;
    }

    public String getWcDesc() {
        return wcDesc;
    }

    public void setWcDesc(String wcDesc) {
        this.wcDesc = wcDesc;
    }
}
