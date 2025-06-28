// LINT_TAG DFE3F6D8A49ACB3E4B45CDEE136AD2B718C1B4570870D5EA523E54CAA3741FEF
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
    NEW ("NEW"),
    SPR ("SPR"),
    WCA ("WCA"),
    WPD ("WPD"),
    WD ("WD"),
    WA ("WA"),
    WCL ("WCL"),
    CLS ("CLS"),
    VD ("VD");
    
    public NonconformanceStatus getNext() {
        return this.ordinal() < NonconformanceStatus.values().length - 1
         ? NonconformanceStatus.values()[this.ordinal() + 1]
         : null;
    }
    private final String value;
    private NonconformanceStatus(String value) {
        this.value = value;
    }
    public String getValue() {
        return value;
    }
}
