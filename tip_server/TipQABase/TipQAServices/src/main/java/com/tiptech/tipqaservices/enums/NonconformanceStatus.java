/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.enums;

/**
 *
 * @author lgh
 */
public enum NonconformanceStatus {
    NEW,
    SPR,
    WCA1,
    WPD,
    WD,
    WA,
    WCA2,
    WCL,
    CLS,
    VD;
    
    public NonconformanceStatus getNext() {
        return this.ordinal() < NonconformanceStatus.values().length - 1
         ? NonconformanceStatus.values()[this.ordinal() + 1]
         : null;
    }
}
