// LINT_TAG D8E64A0379D0177E24CB30584FBE2119787A99B93C592D3D21D1E0020BA327FB
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;
import java.util.List;

public class TCMViewAllocationMassUpdateRequestDTO extends BaseRequestDTO {
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date newShelfLifeExpirationDate;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date newRoomTempExpirationDate;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date newCoolerExpirationDate;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date newMatLifeExpirationDate;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date newShelfLifeWipExpirationDate;
    private Long newRemainingRoomMinutes;
    private Long newRemainingCoolerMinutes;
    private List<Long> imMaterialAllocationPkList;

    public Date getNewShelfLifeExpirationDate() {
        return newShelfLifeExpirationDate;
    }

    public void setNewShelfLifeExpirationDate(Date newShelfLifeExpirationDate) {
        this.newShelfLifeExpirationDate = newShelfLifeExpirationDate;
    }

    public Date getNewRoomTempExpirationDate() {
        return newRoomTempExpirationDate;
    }

    public void setNewRoomTempExpirationDate(Date newRoomTempExpirationDate) {
        this.newRoomTempExpirationDate = newRoomTempExpirationDate;
    }

    public Date getNewCoolerExpirationDate() {
        return newCoolerExpirationDate;
    }

    public void setNewCoolerExpirationDate(Date newCoolerExpirationDate) {
        this.newCoolerExpirationDate = newCoolerExpirationDate;
    }

    public Date getNewMatLifeExpirationDate() {
        return newMatLifeExpirationDate;
    }

    public void setNewMatLifeExpirationDate(Date newMatLifeExpirationDate) {
        this.newMatLifeExpirationDate = newMatLifeExpirationDate;
    }

    public Date getNewShelfLifeWipExpirationDate() {
        return newShelfLifeWipExpirationDate;
    }

    public void setNewShelfLifeWipExpirationDate(Date newShelfLifeWipExpirationDate) {
        this.newShelfLifeWipExpirationDate = newShelfLifeWipExpirationDate;
    }

    public Long getNewRemainingRoomMinutes() {
        return newRemainingRoomMinutes;
    }

    public void setNewRemainingRoomMinutes(Long newRemainingRoomMinutes) {
        this.newRemainingRoomMinutes = newRemainingRoomMinutes;
    }

    public Long getNewRemainingCoolerMinutes() {
        return newRemainingCoolerMinutes;
    }

    public void setNewRemainingCoolerMinutes(Long newRemainingCoolerMinutes) {
        this.newRemainingCoolerMinutes = newRemainingCoolerMinutes;
    }

    public List<Long> getImMaterialAllocationPkList() {
        return imMaterialAllocationPkList;
    }

    public void setImMaterialAllocationPkList(List<Long> imMaterialAllocationPkList) {
        this.imMaterialAllocationPkList = imMaterialAllocationPkList;
    }
}
