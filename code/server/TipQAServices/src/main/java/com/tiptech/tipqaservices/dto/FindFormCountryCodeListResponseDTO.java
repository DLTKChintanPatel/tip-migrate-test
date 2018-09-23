// LINT_TAG C04527000C4F648196F2A2E09EC7C20954BC256FFFB068A7006696C4CF518C77
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCountryCode;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class FindFormCountryCodeListResponseDTO extends BaseDTO{
    private List<GCountryCode> gCountryCodeList;

    public List<GCountryCode> getgCountryCodeList() {
        return gCountryCodeList;
    }

    public void setgCountryCodeList(List<GCountryCode> gCountryCodeList) {
        this.gCountryCodeList = gCountryCodeList;
    }
    
}
