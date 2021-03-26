// LINT_TAG D1B8B2A29B16CB2BB7ABF04D1D67E7DB4ACC337EF9EBF74C90AF524887B5E1F
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;
import java.util.List;

public class TcInventoryUpdateRequestDTO extends BaseRequestDTO {
    private List<Long> tcmInventoryPkList;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date manufactureDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date shelfLifeExpirationDate;
    private Long remainingRoomMinutes;
    private String toolNum;

    public List<Long> getTcmInventoryPkList() {
        return tcmInventoryPkList;
    }

    public void setTcmInventoryPkList(List<Long> tcmInventoryPkList) {
        this.tcmInventoryPkList = tcmInventoryPkList;
    }

    public Date getManufactureDate() {
        return manufactureDate;
    }

    public void setManufactureDate(Date manufactureDate) {
        this.manufactureDate = manufactureDate;
    }

    public Date getShelfLifeExpirationDate() {
        return shelfLifeExpirationDate;
    }

    public void setShelfLifeExpirationDate(Date shelfLifeExpirationDate) {
        this.shelfLifeExpirationDate = shelfLifeExpirationDate;
    }

    public Long getRemainingRoomMinutes() {
        return remainingRoomMinutes;
    }

    public void setRemainingRoomMinutes(Long remainingRoomMinutes) {
        this.remainingRoomMinutes = remainingRoomMinutes;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }
}
