// LINT_TAG 4FA3635AB44CDB25E6D57372AB30333E4C7D954EC1B39B5405857A802B604F7C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmCatToAprovals;
import com.tiptech.tipqadatamodel.domain.DomainBase;

import java.util.List;


public class ExportTypeSettingsResponseDTO extends DomainBase {

    private BuSettingsTypeRelationDTO buSettingsTypeRelation;
    private List<DmTypeDataDTO> dmTypeDataList;

    public BuSettingsTypeRelationDTO getBuSettingsTypeRelation() {
        return buSettingsTypeRelation;
    }

    public void setBuSettingsTypeRelation(BuSettingsTypeRelationDTO buSettingsTypeRelation) {
        this.buSettingsTypeRelation = buSettingsTypeRelation;
    }

    public List<DmTypeDataDTO> getDmTypeDataList() {
        return dmTypeDataList;
    }

    public void setDmTypeDataList(List<DmTypeDataDTO> dmTypeDataList) {
        this.dmTypeDataList = dmTypeDataList;
    }
}
