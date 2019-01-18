// LINT_TAG C1F407825257B2D74FEE4E2C2FC26874E80463FD0505DE050D46F805263E1BDC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtMaster;
import java.util.List;

/**
 *
 * @author Paul
 */
public class GtMasterDTO extends GtMaster {

    private List<CustomDataDTO> additionalFields;

    public GtMasterDTO() {
    }

    public List<CustomDataDTO> getAdditionalFields() {
        return additionalFields;
    }

    public void setAdditionalFields(List<CustomDataDTO> additionalFields) {
        this.additionalFields = additionalFields;
    }

}
