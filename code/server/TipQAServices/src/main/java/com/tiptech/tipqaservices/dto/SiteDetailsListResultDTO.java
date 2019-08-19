// LINT_TAG 39E52F2500F5447CB399D0B76B291E864DB2C021FE69EE5DC344896A8EBF06F2
/*
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsResultDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class SiteDetailsListResultDTO extends BaseDTO {

    private List<SiteDetailsResultDTO> addressDtoList;

    public SiteDetailsListResultDTO() {
    }

    public List<SiteDetailsResultDTO> getAddressDtoList() {
        return addressDtoList;
    }

    public void setAddressDtoList(List<SiteDetailsResultDTO> addressDtoList) {
        this.addressDtoList = addressDtoList;
    }
}
