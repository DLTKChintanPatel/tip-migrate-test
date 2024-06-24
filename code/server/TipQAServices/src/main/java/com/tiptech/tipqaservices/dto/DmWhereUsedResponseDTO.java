package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmWhereUsed;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class DmWhereUsedResponseDTO extends BaseDTO {
    private List<DmWhereUsed> dmWhereUsedList;

    public List<DmWhereUsed> getDmWhereUsedList() {
        return dmWhereUsedList;
    }

    public void setDmWhereUsedList(List<DmWhereUsed> dmWhereUsedList) {
        this.dmWhereUsedList = dmWhereUsedList;
    }
}
