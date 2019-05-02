// LINT_TAG 66CB2B569862132AB0B4E43BB43D41E2E912D961508A3664C81F2397466026C6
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

    public InvAndInStatusResponseDTO() {
    }

    
    public List<String> getStatuses() {
        return statuses;
    }

    public void setStatuses(List<String> statuses) {
        this.statuses = statuses;
    }
}
