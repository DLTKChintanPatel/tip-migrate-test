// LINT_TAG E0FA1027DB497D267A8110B767DC9379B3E15C582F03E1402D625808E1C98340
 // LINT_TAG E5ADBF232BAB92358EBFBC9EA04807FE6630FA36D06DB7EB5AA01A3F3C83B14A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.interfaces.GtMasterIF;
import java.util.List;

/**
 *
 * @author Paul
 */
public class GtMasterDTO extends GtMaster implements GtMasterIF {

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
