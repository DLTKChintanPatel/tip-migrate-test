/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GDispCodes;
import com.tiptech.tipqadatamodel.domain.NcTypDisCdRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetDispositionCodeListResponseDTO extends BaseDTO{
    private List<GDispCodes> gDispCodes;
    private List<NcTypDisCdRel> gNcTypeToDispCodeList;

    public List<GDispCodes> getgDispCodes() {
        return gDispCodes;
    }

    public void setgDispCodes(List<GDispCodes> gDispCodes) {
        this.gDispCodes = gDispCodes;
    }

    public List<NcTypDisCdRel> getgNcTypeToDispCodeList() {
        return gNcTypeToDispCodeList;
    }

    public void setgNcTypeToDispCodeList(List<NcTypDisCdRel> gNcTypeToDispCodeList) {
        this.gNcTypeToDispCodeList = gNcTypeToDispCodeList;
    }
    
}
