// LINT_TAG 35495CB69AC48F8954B47684BE0F2C7A3E1089991B31A92F068E4624BDEDEBC2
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
