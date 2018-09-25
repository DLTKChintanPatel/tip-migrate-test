// LINT_TAG C07463F06489872A585B21DEFDFD0BFD82A91157420B1BF8FC503B4A0C9911BA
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
