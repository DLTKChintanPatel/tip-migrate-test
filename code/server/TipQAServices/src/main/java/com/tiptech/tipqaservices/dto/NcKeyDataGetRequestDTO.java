// LINT_TAG 144874A07FE5E2FD5D62DDBABC25D9695DF46880F76D0A71108E30545F6955B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class NcKeyDataGetRequestDTO extends BaseRequestDTO {
    private long ncsn;

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }
}
