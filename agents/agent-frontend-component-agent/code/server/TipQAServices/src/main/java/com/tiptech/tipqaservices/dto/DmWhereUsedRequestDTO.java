package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class DmWhereUsedRequestDTO extends BaseRequestDTO {
    private List<DmWhereUsedDTO> dmWhereUsedDTOList;

    public DmWhereUsedRequestDTO() {
    }

    public DmWhereUsedRequestDTO(List<DmWhereUsedDTO> dmWhereUsedDTOList) {
        this.dmWhereUsedDTOList = dmWhereUsedDTOList;
    }

    public List<DmWhereUsedDTO> getDmWhereUsedDTOList() {
        return dmWhereUsedDTOList;
    }

    public void setDmWhereUsedDTOList(List<DmWhereUsedDTO> dmWhereUsedDTOList) {
        this.dmWhereUsedDTOList = dmWhereUsedDTOList;
    }
}
