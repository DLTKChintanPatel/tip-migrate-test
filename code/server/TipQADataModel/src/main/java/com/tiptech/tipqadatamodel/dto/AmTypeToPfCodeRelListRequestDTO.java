package com.tiptech.tipqadatamodel.dto;

public class AmTypeToPfCodeRelListRequestDTO extends BaseRequestDTO {
    private String amType;

    public AmTypeToPfCodeRelListRequestDTO(String amType) {
        this.amType = amType;
    }

    public String getAmType() {
        return amType;
    }

    public void setAmType(String amType) {
        this.amType = amType;
    }
}
