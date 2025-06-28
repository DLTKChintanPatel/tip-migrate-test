// LINT_TAG D6DA1A466C516C8AF911B584C9C914A17D23A1DD2A1DF08DAD425960A2BDC037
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
public class SampleMethodUpdateResponseDTO extends BaseDTO{
    private GSamplePlansDTO sampleMethod;

    public GSamplePlansDTO getSampleMethod() {
        return sampleMethod;
    }

    public void setSampleMethod(GSamplePlansDTO sampleMethod) {
        this.sampleMethod = sampleMethod;
    }
}
