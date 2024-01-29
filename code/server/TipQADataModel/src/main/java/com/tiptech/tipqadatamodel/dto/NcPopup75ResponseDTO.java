// LINT_TAG 903D35467BC2337BA33917E0CDED9495FF1CCCD3D733482AD6F1E37BDB52060B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NcTracePopupHeader;
import com.tiptech.tipqadatamodel.domain.GDllForms;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NcPopup75ResponseDTO extends BaseDTO{
    private Popup75InfoObjDTO popup75InfoObj;
    private NcTracePopupHeader ncTracePopupHeader;
    private List<NcTracePopupDetailInfoDTO> popUp75PnList;
    private GDllForms gDllFormsRec;

    public Popup75InfoObjDTO getPopup75InfoObj() {
        return popup75InfoObj;
    }

    public void setPopup75InfoObj(Popup75InfoObjDTO popup75InfoObj) {
        this.popup75InfoObj = popup75InfoObj;
    }

    public NcTracePopupHeader getNcTracePopupHeader() {
        return ncTracePopupHeader;
    }

    public void setNcTracePopupHeader(NcTracePopupHeader ncTracePopupHeader) {
        this.ncTracePopupHeader = ncTracePopupHeader;
    }

    public List<NcTracePopupDetailInfoDTO> getPopUp75PnList() {
        return popUp75PnList;
    }

    public void setPopUp75PnList(List<NcTracePopupDetailInfoDTO> popUp75PnList) {
        this.popUp75PnList = popUp75PnList;
    }

    public GDllForms getgDllFormsRec() {
        return gDllFormsRec;
    }

    public void setgDllFormsRec(GDllForms gDllFormsRec) {
        this.gDllFormsRec = gDllFormsRec;
    }
    
    
}
