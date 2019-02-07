// LINT_TAG 2E48849A78A57C336B2CCDEEBC2D36BE1BBFB676AA8DF59C28595CD271608A0F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCommCode;
import java.util.List;

/**
 *
 * @author jmc
 */
public class CommCodeListResponseDTO extends BaseDTO {
    private List<GCommCode> commCodeList;

    public CommCodeListResponseDTO() {
    }

    public List<GCommCode> getCommCodeList() {
        return commCodeList;
    }

    public void setCommCodeList(List<GCommCode> commCodeList) {
        this.commCodeList = commCodeList;
    }

    @Override
    public String toString() {
        return "CommCodeListResponseDTO{" + "commCodeList=" + commCodeList + '}';
    }
    
}
