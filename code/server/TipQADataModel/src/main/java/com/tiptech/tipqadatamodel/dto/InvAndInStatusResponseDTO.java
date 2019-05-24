// LINT_TAG E97621496634C357935CCDB926B96E440377C45A40196DC0B690DF34F7E79C5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rafiul
 */
public class InvAndInStatusResponseDTO extends BaseDTO{
    private List<String> statuses;
    private String defaultStatus;

    public String getDefaultStatus() {
        return defaultStatus;
    }

    public void setDefaultStatus(String defaultStatus) {
        this.defaultStatus = defaultStatus;
    }

    public InvAndInStatusResponseDTO() {
    }

    
    public List<String> getStatuses() {
        return statuses;
    }

    public void setStatuses(List<String> statuses) {
        this.statuses = statuses;
    }
}
