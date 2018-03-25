/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

/**
 *
 * @author Paul
 */
@JsonIgnoreProperties( ignoreUnknown = true )
public class UserPref {

    private boolean ShowDashboard;
    private boolean ClockOffCompletingSFEOP;

    public UserPref () {
    }

    public boolean isShowDashboard () {
        return ShowDashboard;
    }

    public void setShowDashboard ( boolean ShowDashboard ) {
        this.ShowDashboard = ShowDashboard;
    }

    public boolean isClockOffCompletingSFEOP () {
        return ClockOffCompletingSFEOP;
    }

    public void setClockOffCompletingSFEOP ( boolean ClockOffCompletingSFEOP ) {
        this.ClockOffCompletingSFEOP = ClockOffCompletingSFEOP;
    }

}
