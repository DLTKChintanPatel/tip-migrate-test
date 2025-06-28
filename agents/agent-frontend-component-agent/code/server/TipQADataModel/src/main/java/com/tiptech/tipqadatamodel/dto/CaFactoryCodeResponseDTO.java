// LINT_TAG E168144F7C12DBFC8DF3368133BBFBD333B44C615FC44B908963AB2FC8B0298F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class CaFactoryCodeResponseDTO extends BaseDTO{
    
    private List<String> factoryCodes;

    public List<String> getFactoryCodes() {
        return factoryCodes;
    }

    public void setFactoryCodes(List<String> factoryCodes) {
        this.factoryCodes = factoryCodes;
    }

    @Override
    public String toString() {
        return "CaFactoryCodeResponseDTO{" + "factoryCodes=" + factoryCodes + '}';
    }
    
    
    
}
