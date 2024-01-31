// LINT_TAG 23CE97B78D736393E5787F167F19F43EBEE01FA112209D35B37C71735AAFB48C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RiToolUsageDTO;

/**
 *
 * @author Paul
 */
public class RiToolUsageSaveResponseDTO extends BaseDTO {

    private RiToolUsageDTO riToolUsage;

    public RiToolUsageSaveResponseDTO() {
    }

    public RiToolUsageDTO getRiToolUsage() {
        return riToolUsage;
    }

    public void setRiToolUsage(RiToolUsageDTO riToolUsage) {
        this.riToolUsage = riToolUsage;
    }

    @Override
    public String toString() {
        return "RiToolUsageSaveResponseDTO{" + "riToolUsage=" + riToolUsage + '}';
    }

}
