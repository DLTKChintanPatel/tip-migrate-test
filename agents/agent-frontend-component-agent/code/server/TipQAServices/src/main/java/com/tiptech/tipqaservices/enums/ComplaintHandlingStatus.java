// LINT_TAG 24CAD0A8973C673692DCA23C293B6FAFEB36851D9F01A23A91735688933EED36
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.enums;


public enum ComplaintHandlingStatus {
    NEW,
    WC,
    WE,
    WCA,
    WA,
    WCL,
    CLS,
    VD;
    
    public ComplaintHandlingStatus getNext() {
        return this.ordinal() < ComplaintHandlingStatus.values().length - 1
         ? ComplaintHandlingStatus.values()[this.ordinal() + 1]
         : null;
    }
}
