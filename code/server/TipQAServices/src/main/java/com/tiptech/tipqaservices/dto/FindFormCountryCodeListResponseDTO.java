// LINT_TAG DCF5C6B3E4E258082E04053DEDEC6EC21284C8E5F65BFECD457D66D7C5713EA4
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
