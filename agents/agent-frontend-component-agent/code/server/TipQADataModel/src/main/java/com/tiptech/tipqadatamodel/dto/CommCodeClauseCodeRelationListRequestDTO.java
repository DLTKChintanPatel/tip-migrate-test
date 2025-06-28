// LINT_TAG CBBF9B6944186EEE87F8E95B53FEA1AB71340DDAA0A5FC870552D00822C027D4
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
public class CommCodeClauseCodeRelationListRequestDTO extends BaseRequestDTO{
    private String commRefNum;

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }
}
