// LINT_TAG 94B0EA1D0E8277DC954B26298E619C74A0C33A08BA0AAE8A39EC28E2F91994A4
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
