// LINT_TAG E603C269BCFC3C12FBD122FF08F95E5C85C164BBDED88A2A5600690D3D87A7B9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class RiPriorityDeleteRequestDTO extends BaseRequestDTO {
    private long riPrioritySn;

    public long getRiPrioritySn() {
        return riPrioritySn;
    }

    public void setRiPrioritySn(long riPrioritySn) {
        this.riPrioritySn = riPrioritySn;
    }
}
