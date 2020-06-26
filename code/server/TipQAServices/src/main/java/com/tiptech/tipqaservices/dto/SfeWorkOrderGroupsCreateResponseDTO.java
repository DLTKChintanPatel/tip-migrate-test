// LINT_TAG A9AC4B2350515EA575D74919AC0B434F34ADAC3A2B087202F90FA82AF60DCFB6
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SfeWorkOrderGroups;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class SfeWorkOrderGroupsCreateResponseDTO extends BaseDTO {
    private List<SfeWorkOrderGroups> sfeWorkOrderGroupList;

    public List<SfeWorkOrderGroups> getSfeWorkOrderGroupList() {
        return sfeWorkOrderGroupList;
    }

    public void setSfeWorkOrderGroupList(List<SfeWorkOrderGroups> sfeWorkOrderGroupList) {
        this.sfeWorkOrderGroupList = sfeWorkOrderGroupList;
    }
}
