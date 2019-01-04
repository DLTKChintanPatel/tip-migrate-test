// LINT_TAG 816DA6C24E6157608B2DAC8EF728C184C3DC9035F773925E1A66F926B0133507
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
public class RiGetDefaultCritRequestDTO extends BaseRequestDTO{
    private long critSn;
    private String parentBu;

    public String getParentBu() {
        return parentBu;
    }

    public void setParentBu(String parentBu) {
        this.parentBu = parentBu;
    }

    public long getCritSn() {
        return critSn;
    }

    public void setCritSn(long critSn) {
        this.critSn = critSn;
    }
}
