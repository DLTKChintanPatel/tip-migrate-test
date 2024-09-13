package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NcCaPopup;
import com.tiptech.tipqadatamodel.domain.NcGenericPop8;
import com.tiptech.tipqadatamodel.domain.NcPdPopup;
import com.tiptech.tipqadatamodel.domain.NcPopup;
import com.tiptech.tipqadatamodel.domain.NcDisPopup;

import java.util.List;

public class TipPopupRequestResponseDTO extends BaseDTO {

    private String moduleType;

    private List<NcCaPopup> ncCaPopupList;
    private List<NcDisPopup> ncDisPopupList;

    private List<NcPopup> ncPopupList;

    private List<NcGenericPop8> ncPredispPopup7List;

    private List<NcPdPopup> ncPdPopupList;

    private long popupId;

    public List<NcCaPopup> getNcCaPopupList() {
        return ncCaPopupList;
    }

    public void setNcCaPopupList(List<NcCaPopup> ncCaPopupList) {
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

    public List<NcPopup> getNcPopupList() {
        return ncPopupList;
    }

    public void setNcPopupList(List<NcPopup> ncPopupList) {
        this.ncPopupList = ncPopupList;
    }

    public List<NcDisPopup> getNcDisPopupList() {
        return ncDisPopupList;
    }

    public void setNcDisPopupList(List<NcDisPopup> ncDisPopupList) {
        this.ncDisPopupList = ncDisPopupList;
    }
    public List<NcGenericPop8> getNcPredispPopup7List() {
        return ncPredispPopup7List;
    }

    public void setNcPredispPopup7List(List<NcGenericPop8> ncPredispPopup7List) {
        this.ncPredispPopup7List = ncPredispPopup7List;
    }

    public List<NcPdPopup> getNcPdPopupList() {
        return ncPdPopupList;
    }

    public void setNcPdPopupList(List<NcPdPopup> ncPdPopupList) {
        this.ncPdPopupList = ncPdPopupList;
    }
}
