package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class DmWhereUsedRequestDTO extends BaseRequestDTO {
    private List<DmWhereUsedDTO> dmWhereUsedList;

    public List<DmWhereUsedDTO> getDmWhereUsedList() {
        return dmWhereUsedList;
    }

    public void setDmWhereUsedList(List<DmWhereUsedDTO> dmWhereUsedList) {
        this.dmWhereUsedList = dmWhereUsedList;
    }
}
