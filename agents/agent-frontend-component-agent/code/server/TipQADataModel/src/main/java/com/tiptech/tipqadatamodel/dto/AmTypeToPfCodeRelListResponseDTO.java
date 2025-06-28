package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class AmTypeToPfCodeRelListResponseDTO extends BaseDTO {
    private List<AmTypeToPfCodeRelDTO> amTypeToPfCodeRelList;

    public List<AmTypeToPfCodeRelDTO> getAmTypeToPfCodeRelList() {
        return amTypeToPfCodeRelList;
    }

    public void setAmTypeToPfCodeRelList(List<AmTypeToPfCodeRelDTO> amTypeToPfCodeRelList) {
        this.amTypeToPfCodeRelList = amTypeToPfCodeRelList;
    }
}
