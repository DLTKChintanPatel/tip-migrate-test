/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class CaFactoryCodeRequestDTO extends BaseRequestDTO{
    private String caType;
    private long caTypeRev;
    private String loginId;
    

    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public long getCaTypeRev() {
        return caTypeRev;
    }

    public void setCaTypeRev(long caTypeRev) {
        this.caTypeRev = caTypeRev;
    }
    
}
