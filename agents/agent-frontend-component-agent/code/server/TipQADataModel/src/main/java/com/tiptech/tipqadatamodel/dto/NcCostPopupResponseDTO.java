package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GDllForms;
import com.tiptech.tipqadatamodel.domain.NcCostPopup;

public class NcCostPopupResponseDTO extends BaseDTO {

    private GDllForms gDllFormsRec;
    private NcCostPopup ncCostPopup;

    public NcCostPopup getNcCostPopup() {
        return ncCostPopup;
    }

    public void setNcCostPopup(NcCostPopup ncCostPopup) {
        this.ncCostPopup = ncCostPopup;
    }

    public GDllForms getgDllFormsRec() {
        return gDllFormsRec;
    }

    public void setgDllFormsRec(GDllForms gDllFormsRec) {
        this.gDllFormsRec = gDllFormsRec;
    }
}
