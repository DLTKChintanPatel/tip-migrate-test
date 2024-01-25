// LINT_TAG 37D1834FE0A53F6A81EA7A5EA98FFB1229D46907CEDB0FAD13F839832F1E553E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCountryCode;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class CountryCodeQueryResponseDTO extends BaseDTO{
    private List<GCountryCode> countryCodeList;

    public void setCountryCodeList(List<GCountryCode> countryCodeList) {
        this.countryCodeList = countryCodeList;
    }

    public List<GCountryCode> getCountryCodeList() {
        return countryCodeList;
    }
}
