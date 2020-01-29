// LINT_TAG EBA7379CA42F12069880B10E0758D8FCC3413AF004D222E286251F5ADBC08021
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NclineCls;

/**
 *
 * @author cbp
 */
public class NcClsLetterResponseDTO extends BaseDTO{
    private NclineCls nclineCls;

    public NcClsLetterResponseDTO() {
    }

    public NclineCls getNclineCls() {
        return nclineCls;
    }

    public void setNclineCls(NclineCls nclineCls) {
        this.nclineCls = nclineCls;
    }
}
