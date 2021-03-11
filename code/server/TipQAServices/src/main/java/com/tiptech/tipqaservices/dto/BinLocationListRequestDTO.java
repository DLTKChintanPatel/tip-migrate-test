// LINT_TAG CD15B2B790039937623DCE9589575F6C464FCCAC048F85540001E0F3CEC9F4F9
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
public class BinLocationListRequestDTO extends BaseRequestDTO{
    private String binLocationCode;
    private String binLocationCodeDesc;

    public String getBinLocationCode() {
        return binLocationCode;
    }

    public void setBinLocationCode(String binLocationCode) {
        this.binLocationCode = binLocationCode;
    }

    public String getBinLocationCodeDesc() {
        return binLocationCodeDesc;
    }

    public void setBinLocationCodeDesc(String binLocationCodeDesc) {
        this.binLocationCodeDesc = binLocationCodeDesc;
    }
}
