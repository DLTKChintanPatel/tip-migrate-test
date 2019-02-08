// LINT_TAG FA59BF49266C9A14A118C0FBC068C5595F1753644653CBC65FB47273A9BCE722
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
