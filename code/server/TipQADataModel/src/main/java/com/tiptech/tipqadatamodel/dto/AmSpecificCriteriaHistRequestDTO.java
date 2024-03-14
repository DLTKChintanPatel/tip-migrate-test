// LINT_TAG AFE30B8A74D77CA44D555967C7E7A4D4D3EC7B6C3AE5D950702843C8A03739C2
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
public class AmSpecificCriteriaHistRequestDTO extends BaseRequestDTO{
    private Long critSn;

    public Long getCritSn() {
        return critSn;
    }

    public void setCritSn(Long critSn) {
        this.critSn = critSn;
    }
}
