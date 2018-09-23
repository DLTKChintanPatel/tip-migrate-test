// LINT_TAG 7876FB9F29A18F142771ADDD98CC3E131AEC49051B7F6CFC12166DF865710145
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
