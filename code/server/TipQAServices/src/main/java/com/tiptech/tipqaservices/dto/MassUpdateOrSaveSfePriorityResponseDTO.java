// LINT_TAG ACB369AB0C1488FA32048F5E3BD9A3D99544ADEFB999B7AC2C6057BCD8E11976
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SfePriority;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class MassUpdateOrSaveSfePriorityResponseDTO extends BaseDTO {
    private List<SfePriority> sfePriorityList;

    public List<SfePriority> getSfePriorityList() {
        return sfePriorityList;
    }

    public void setSfePriorityList(List<SfePriority> sfePriorityList) {
        this.sfePriorityList = sfePriorityList;
    }
}
