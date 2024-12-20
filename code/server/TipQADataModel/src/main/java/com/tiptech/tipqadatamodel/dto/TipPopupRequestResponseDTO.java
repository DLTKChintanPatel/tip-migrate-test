package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NcGenericPop13;


import java.util.List;

public class TipPopupRequestResponseDTO extends BaseDTO {
    private String moduleType;
    private long popupId;
    private boolean containsDefault;
    private List<NcGenericPop13> ncGenericPop13List;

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

    public boolean isContainsDefault() {
        return containsDefault;
    }

    public void setContainsDefault(boolean containsDefault) {
        this.containsDefault = containsDefault;
    }

    public List<NcGenericPop13> getNcGenericPop13List() {
        return ncGenericPop13List;
    }

    public void setNcGenericPop13List(List<NcGenericPop13> ncGenericPop13List) {
        this.ncGenericPop13List = ncGenericPop13List;
    }
}
