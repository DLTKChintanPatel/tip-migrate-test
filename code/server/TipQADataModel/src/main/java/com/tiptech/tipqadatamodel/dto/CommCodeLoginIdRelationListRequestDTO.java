// LINT_TAG A215CAEDF0273F5DB38A9C5B5DDFB4475FE36D36740502DAC7BA26EC784C0C5D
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
public class CommCodeLoginIdRelationListRequestDTO extends BaseRequestDTO{
    private String commRefNum;

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }
}
