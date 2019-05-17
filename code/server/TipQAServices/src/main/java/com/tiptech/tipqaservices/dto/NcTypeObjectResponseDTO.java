// LINT_TAG EF3595A12A6A43ED4E0C6C86FBEAF036F39D7A03A6583FD0EDF3A7314F6A4A0F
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
