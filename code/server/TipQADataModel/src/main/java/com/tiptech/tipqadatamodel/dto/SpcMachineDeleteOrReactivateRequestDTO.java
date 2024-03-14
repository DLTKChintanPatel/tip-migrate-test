// LINT_TAG 513C941FF292C57B34F1170B0C7DF92D9AF5131EFA0AAB578C7E826D6C6DB9E3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

public class SpcMachineDeleteOrReactivateRequestDTO extends BaseRequestDTO {

    private String machine;

    public String getMachine() {
        return machine;
    }

    public void setMachine(String machine) {
        this.machine = machine;
    }
}
