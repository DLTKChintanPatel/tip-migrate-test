// LINT_TAG A76BC21676EF24C8F6DC726C6F088FBECC2391C4C762F2484B78307DD723DA96
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NcTracePopupDetailInfoDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NcPopup75DetailDataSaveResponseDTO extends BaseDTO{
    private List<NcTracePopupDetailInfoDTO> popUp75PnList;

    public List<NcTracePopupDetailInfoDTO> getPopUp75PnList() {
        return popUp75PnList;
    }

    public void setPopUp75PnList(List<NcTracePopupDetailInfoDTO> popUp75PnList) {
        this.popUp75PnList = popUp75PnList;
    }
    
    
}
