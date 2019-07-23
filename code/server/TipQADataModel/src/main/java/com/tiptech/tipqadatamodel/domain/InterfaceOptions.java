// LINT_TAG F6D1534AC50E01BE615DB051C956CC575B6D2DE1C10BD9E502D1F0E3B03B4ABB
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

    @JsonProperty("TSAPOptions.Data")
    public SAPOptions sapOptions;

    @JsonProperty("THostToQAOptions.Data")
    public HostToQAOptions hostToQAOptions;
    
    @JsonProperty("TDeltekToQAOptions.Data")
    public DeltekToQAOptions deltekToQAOptions;
    
    @JsonProperty("TQAToDeltekOptions.Data")
    public QAToDeltekOptions qAToDeltekOptions;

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
