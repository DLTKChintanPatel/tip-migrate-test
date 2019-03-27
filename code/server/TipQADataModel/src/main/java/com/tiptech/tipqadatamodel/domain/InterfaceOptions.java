// LINT_TAG C28AB0B8948ED91E0D68EE04830141F94DE302ADD50F51255F6AA6B3B887AB6D
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

/**
 *
 * @author mob
 */
public class InterfaceOptions {
    
    //Public property only; don't generate getter/setter on this property
    //Create only a separate getter getOracleToQAOptionsData property (see below)
    @JsonProperty("TOracleToQAOptions.Data")
    public OracleToQAOptions oracleToQAOptions;

    //Public property only; don't generate getter/setter
    //Create only a separate getter getQAToOracleOptionsData property (see below)
    @JsonProperty("TQAToOracleOptions.Data")
    public QAToOracleOptions qaToOracleOptions;

    public InterfaceOptions() {
    }
    

    public OracleToQAOptions getOracleToQAOptionsData() {
        return oracleToQAOptions;
    }

    public QAToOracleOptions getQAToOracleOptionsData() {
        return qaToOracleOptions;
    }

    @Override
    public String toString() {
        return "InterfaceOptions{" + "oracleToQAOptions=" + oracleToQAOptions + ", qaToOracleOptions=" + qaToOracleOptions + '}';
    }
    
    
}
