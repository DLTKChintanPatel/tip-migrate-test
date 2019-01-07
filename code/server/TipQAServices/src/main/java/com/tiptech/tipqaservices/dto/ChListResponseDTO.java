// LINT_TAG 227B0112280B93711802A23B6DE9AB1B3CFA0B0693E517E3D0B78E14780A3E26
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChPwadmin;
import com.tiptech.tipqadatamodel.dto.ChListDTO;
import java.util.List;


public class ChListResponseDTO extends ChBaseDTO {
    
    private List<ChListDTO> chList;
    private ChPwadmin chPwadmin;

    public List<ChListDTO> getChList() {
        return chList;
    }

    public void setChList(List<ChListDTO> chList) {
        this.chList = chList;
    }

    public ChPwadmin getChPwadmin() {
        return chPwadmin;
    }

    public void setChPwadmin(ChPwadmin chPwadmin) {
        this.chPwadmin = chPwadmin;
    }

}
