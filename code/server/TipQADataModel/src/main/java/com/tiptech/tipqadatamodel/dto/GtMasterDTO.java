 // LINT_TAG E5ADBF232BAB92358EBFBC9EA04807FE6630FA36D06DB7EB5AA01A3F3C83B14A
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
