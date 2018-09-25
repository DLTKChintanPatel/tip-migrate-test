// LINT_TAG 6A428512C23609252B8BBB9B65E0231482503618BEC63887DB7143003E0B2612
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCountryCode;
import java.util.List;


public class LoginIdResponseDTO extends BaseDTO{
    private AcIdsDTO acIds;
    private List<GCountryCode> countryCodeList;

    public void setAcIds(AcIdsDTO acIds) {
        this.acIds = acIds;
    }

    public void setCountryCodeList(List<GCountryCode> countryCodeList) {
        this.countryCodeList = countryCodeList;
    }

    public AcIdsDTO getAcIds() {
        return acIds;
    }

    public List<GCountryCode> getCountryCodeList() {
        return countryCodeList;
    }
}
