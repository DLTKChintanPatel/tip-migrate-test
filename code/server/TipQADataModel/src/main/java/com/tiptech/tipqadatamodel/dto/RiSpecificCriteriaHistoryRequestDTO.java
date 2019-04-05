// LINT_TAG 9CEB3E7D8258634DC686430D71C67CE467B44241E9FBE8F99633273AF55AAF8B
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
public class RiSpecificCriteriaHistoryRequestDTO extends BaseRequestDTO {
    private Long critSn;
    private String critCode;

    public Long getCritSn() {
        return critSn;
    }

    public void setCritSn(Long critSn) {
        this.critSn = critSn;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }
}
