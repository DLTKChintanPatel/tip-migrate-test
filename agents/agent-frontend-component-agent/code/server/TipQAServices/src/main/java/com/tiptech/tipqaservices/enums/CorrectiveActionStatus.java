// LINT_TAG 26E8C4D3EA2BB2064709B77C4237BE64621E8C32B885F8C5FB2BB16E0B68C8A3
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
public enum CorrectiveActionStatus {
    NEW,
    WCA,
    WA,
    WFL,
    WCL,
    CLS,
    VD;
    
    public CorrectiveActionStatus getNext() {
        return this.ordinal() < CorrectiveActionStatus.values().length - 1
         ? CorrectiveActionStatus.values()[this.ordinal() + 1]
         : null;
    }
}
