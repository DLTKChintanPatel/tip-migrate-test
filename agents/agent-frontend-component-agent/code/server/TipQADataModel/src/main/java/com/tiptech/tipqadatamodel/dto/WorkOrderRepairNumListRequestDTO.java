// LINT_TAG D299DB0B84088F55AC8F4146A35E0F8BED54875B2C600E1B760FDFFFEF16E2A3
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
public class WorkOrderRepairNumListRequestDTO extends BaseRequestDTO{
    private String repairNumber;

    public String getRepairNumber() {
        return repairNumber;
    }

    public void setRepairNumber(String repairNumber) {
        this.repairNumber = repairNumber;
    }
}
