// LINT_TAG EF7C5A4F35E6E9E2DB251DCF8CC17FE841C3B62E24B2259C8DC0C8E861C6BF0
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
