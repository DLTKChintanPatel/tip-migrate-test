// LINT_TAG 34F643639A6A0C02609AC7329DD5E2BD38E33FA1B59BA10BA2A7CEA807CD3D92
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class CaListingCaTypeDTO {
    private String caType;
    private List<CaListingCaStatusDTO> caStatusList;

    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
    }

    public List<CaListingCaStatusDTO> getCaStatusList() {
        return caStatusList;
    }

    public void setCaStatusList(List<CaListingCaStatusDTO> caStatusList) {
        this.caStatusList = caStatusList;
    }
}
