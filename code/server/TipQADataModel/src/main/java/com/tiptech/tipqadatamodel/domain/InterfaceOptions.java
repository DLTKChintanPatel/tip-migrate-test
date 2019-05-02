// LINT_TAG 5087C8B82F7DD5DEAE37DB860ABAB6868966F838F1CD38038E6DCA4E5D6A48A1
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
    
    @JsonProperty("THostToQAOptions.Data")
    public HostToQAOptions hostToQAOptions;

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

    public HostToQAOptions getHostToQAOptionsData() {
        return hostToQAOptions;
    }
    
    @Override
    public String toString() {
        return "InterfaceOptions{" + "oracleToQAOptions=" + oracleToQAOptions + ", qaToOracleOptions=" + qaToOracleOptions + '}';
    }
    
    
}
