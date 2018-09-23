// LINT_TAG EFC742CA26D4A503216D8C1DB70D906A8B11A78E4FEEB86356F7DDAE8D2E9783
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
