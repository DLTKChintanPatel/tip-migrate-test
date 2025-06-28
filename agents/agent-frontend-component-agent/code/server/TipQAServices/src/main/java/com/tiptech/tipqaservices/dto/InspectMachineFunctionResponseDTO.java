// LINT_TAG 4F859C1DC12EF9DF987712A1DD63003FD319D942B67CAC76902B2AC1D8662E8F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author habib
 */
public class InspectMachineFunctionResponseDTO extends BaseDTO{
    private String testName;
    private Long value;

    public void setTestName(String testName) {
        this.testName = testName;
    }

    public void setValue(Long value) {
        this.value = value;
    }

    public String getTestName() {
        return testName;
    }

    public Long getValue() {
        return value;
    }
}
