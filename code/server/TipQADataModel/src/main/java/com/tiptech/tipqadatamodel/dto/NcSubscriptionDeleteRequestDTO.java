// LINT_TAG C02B5F858DA110A4D7AF52928D8A003A7258BCA989B3DD19475C7C13F11DD324
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author tab
 */
public class NcSubscriptionDeleteRequestDTO extends BaseRequestDTO {

    private long ncsn;
    private String loginId;

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
}
