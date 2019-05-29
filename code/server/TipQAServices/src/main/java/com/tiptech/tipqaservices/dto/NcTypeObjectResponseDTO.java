// LINT_TAG D94EC6770BC3674094258D0063628D401696D836D1F13EBB835C6E4FD3E4C0C1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeExtDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeHistDTO;

/**
 *
 * @author aef
 */
public class NcTypeObjectResponseDTO extends BaseDTO {

    NcTypeExtDTO ncType;
    NcTypeHistDTO ncTypeHist;

    public NcTypeExtDTO getNcType() {
        return ncType;
    }

    public void setNcType(NcTypeExtDTO ncType) {
        this.ncType = ncType;
    }

    public NcTypeHistDTO getNcTypeHist() {
        return ncTypeHist;
    }

    public void setNcTypeHist(NcTypeHistDTO ncTypeHist) {
        this.ncTypeHist = ncTypeHist;
    }

}
