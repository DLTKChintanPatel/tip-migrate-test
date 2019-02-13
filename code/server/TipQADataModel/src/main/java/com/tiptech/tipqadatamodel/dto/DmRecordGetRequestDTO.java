// LINT_TAG B5439454FED12C9FCE561FFA9536F77722C7867721BDF5CB525D787F0D8C96E9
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
