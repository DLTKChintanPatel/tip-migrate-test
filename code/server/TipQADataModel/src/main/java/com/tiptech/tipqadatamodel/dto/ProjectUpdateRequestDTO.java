// LINT_TAG 8D9E08E89CC239F463B965CE81527873046DED0121DBE5E152F5D09C24171F7A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GProject;

/**
 *
 * @author rs
 */
public class ProjectUpdateRequestDTO extends BaseRequestDTO{
    private GProject contract;
    private boolean isNew;

    public GProject getContract() {
        return contract;
    }

    public void setContract(GProject contract) {
        this.contract = contract;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
