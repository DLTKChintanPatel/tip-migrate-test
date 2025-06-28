package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GLocationFactoryRel;
import org.springframework.beans.BeanUtils;

public class LocationFactoryRelDTO extends GLocationFactoryRel {
    private String factoryDesc;

    public LocationFactoryRelDTO() {
    }

    public LocationFactoryRelDTO(GLocationFactoryRel gLocationFactoryRel, String factoryDesc) {
        BeanUtils.copyProperties(gLocationFactoryRel, this);
        this.factoryDesc = factoryDesc;
    }

    public String getFactoryDesc() {
        return factoryDesc;
    }

    public void setFactoryDesc(String factoryDesc) {
        this.factoryDesc = factoryDesc;
    }
}
