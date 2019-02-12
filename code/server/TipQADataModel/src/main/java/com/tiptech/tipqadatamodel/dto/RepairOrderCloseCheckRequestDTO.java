// LINT_TAG DDD3741D7CFB6822CC0785CF6000E1948FD6C368C5195BB523D0CBB84CE7B239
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
public class RepairOrderCloseCheckRequestDTO extends BaseRequestDTO{
    private String repairNumber;

    public String getRepairNumber() {
        return repairNumber;
    }

    public void setRepairNumber(String repairNumber) {
        this.repairNumber = repairNumber;
    }
}
