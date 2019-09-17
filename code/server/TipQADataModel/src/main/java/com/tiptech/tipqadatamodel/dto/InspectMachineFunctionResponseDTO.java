// LINT_TAG B6E030C1615BB297E263ACCCC383BC3C6DACD49C31726CF25F21C4C6A208153E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;


public class InspectMachineFunctionResponseDTO extends BaseDTO{
    private String testName;
    private Long value;

    public String getTestName() {
        return testName;
    }

    public void setTestName(String testName) {
        this.testName = testName;
    }

    public Long getValue() {
        return value;
    }

    public void setValue(Long value) {
        this.value = value;
    }
}
