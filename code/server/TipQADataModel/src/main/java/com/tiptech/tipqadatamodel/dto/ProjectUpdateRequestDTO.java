// LINT_TAG 583A0DCEC2841601FF68361499C37932B7A2E8417D9EABB22D35C64241417DE0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GContract;

/**
 *
 * @author rs
 */
public class ProjectUpdateRequestDTO extends BaseRequestDTO{
    private GContract contract;
    private boolean isNew;

    public GContract getContract() {
        return contract;
    }

    public void setContract(GContract contract) {
        this.contract = contract;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
