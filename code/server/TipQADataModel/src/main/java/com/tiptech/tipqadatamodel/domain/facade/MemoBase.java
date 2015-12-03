/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain.facade;

/**
 *
 * @author avmin
 */
public abstract class MemoBase {

    public String getRStatus() {
        return "A";
    }

    public void setRStatus(String RStatus) {
        // do nothing
    }
 
    public abstract long getPk();
    public abstract void setPk(Long pk);
}
