// LINT_TAG 984F2FE78233F4E70AC28DD925C4467C8661F06A49FDAB9607AF8A6012020911
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;


public class ChSubscriptionDeleteRequestDTO extends BaseRequestDTO {
    
    private long chsn;
    private String loginId;

    public long getChsn() {
        return chsn;
    }

    public void setChsn(long chsn) {
        this.chsn = chsn;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

}
