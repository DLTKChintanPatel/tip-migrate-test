// LINT_TAG 863068AAB96C818057A0E4A126C093DC01432A02E89CD646223C53D192F1ED2F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author mob
 */
public class PoClauseDetailRequestDTO extends BaseRequestDTO {
    private Long risn;
    private String poNumber;
    private Long poLine;
    private Long releaseNum;

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getReleaseNum() {
        return releaseNum;
    }

    public void setReleaseNum(Long releaseNum) {
        this.releaseNum = releaseNum;
    }

    public Long getPoLine() {
        return poLine;
    }

    public void setPoLine(Long poLine) {
        this.poLine = poLine;
    }
    
}
