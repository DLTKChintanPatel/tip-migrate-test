// LINT_TAG 187C244D09D44844393FD3FD911C6F00A0A72A210470F48B53146F2AF4937108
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
public class OverwriteKey {
        
    @JsonProperty("KeyField")
    public String keyField;

    @JsonProperty("KeyValue")
    public String keyValue;

    @JsonProperty("OverwriteField")
    public String overwriteField;

    public OverwriteKey() {
    }

    @Override
    public String toString() {
        return "OverwriteKey{" + "keyField=" + keyField + ", keyValue=" + keyValue + ", overwriteField=" + overwriteField + '}';
    }

}
