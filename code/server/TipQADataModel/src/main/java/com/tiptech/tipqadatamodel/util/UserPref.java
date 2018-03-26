/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;

/**
 *
 * @author Paul
 */
@JsonIgnoreProperties( ignoreUnknown = true )
public class UserPref {

    @JsonProperty( "ShowDashboard" )
    public boolean showDashboard;
    @JsonProperty( "ClockOffCompletingSFEOP" )
    public boolean clockOffCompletingSFEOP;

    public UserPref () {
    }

}
