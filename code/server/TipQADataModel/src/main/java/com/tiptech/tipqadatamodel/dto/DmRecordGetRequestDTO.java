// LINT_TAG DED9CFB245F4FAB7ECB06DA1FBF91F2389C45D569A3E7B7D5A6CC839754110BC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class DmRecordGetRequestDTO extends BaseRequestDTO {
    private Long dmsn;
    private String rowBu;

    public String getRowBu() {
        return rowBu;
    }

    public void setRowBu(String rowBu) {
        this.rowBu = rowBu;
    }

    public Long getDmsn() {
        return dmsn;
    }

    public void setDmsn(Long dmsn) {
        this.dmsn = dmsn;
    }
}
