// LINT_TAG 2A5D2F65FC3187D8D3B8CA7A2AABB02E3FD2C210CAE2ED8D39BD92392D7D02C4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 *
 * @author mob
 */
public class OverwriteSettings {
    
    //Public properties only; don't generate getter/setters
    
    @JsonProperty("Key")
    public OverwriteKey overwritekey;
    
    @JsonProperty("Value")
    public String overwriteValue;

    public OverwriteSettings() {
    }

    @Override
    public String toString() {
        return "OverwriteSettings{" + "overwritekey=" + overwritekey + ", overwriteValue=" + overwriteValue + '}';
    }

}
