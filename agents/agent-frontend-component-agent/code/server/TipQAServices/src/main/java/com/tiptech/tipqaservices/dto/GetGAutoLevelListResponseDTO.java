// LINT_TAG 3E77318CCF11B1B0A2C8FFC3B7E7EC4155D85FA349C7131E3F74A473B22EA84
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GAutoLevel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetGAutoLevelListResponseDTO extends BaseDTO{
    private List<GAutoLevel> gAutoLevelList;

    public List<GAutoLevel> getgAutoLevelList() {
        return gAutoLevelList;
    }

    public void setgAutoLevelList(List<GAutoLevel> gAutoLevelList) {
        this.gAutoLevelList = gAutoLevelList;
    }
}
