// LINT_TAG B6ACDEDFA65E8454A8A21E504C7AC3D9D89C7980F3C7A065EEE748142C5EAEA0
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
public class GetRiCommodityToCommonCritListRequestDTO extends BaseRequestDTO{
    private String commRefNum;

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }
}
