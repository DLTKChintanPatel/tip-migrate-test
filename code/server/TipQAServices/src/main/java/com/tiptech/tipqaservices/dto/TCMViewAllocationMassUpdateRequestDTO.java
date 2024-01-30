// LINT_TAG 11EE06E8755310EECEEDCB432A2611DCB61930BE51ACCC1BF8E57C3EB4B78514
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;
import java.util.List;

public class TCMViewAllocationMassUpdateRequestDTO extends BaseRequestDTO {
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date newShelfLifeExpirationDate;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date newRoomTempExpirationDate;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date newCoolerExpirationDate;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date newMatHandLifeExpirationDate;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date newShelfLifeWipExpirationDate;
    private Long newRemainingRoomMinutes;
    private Long newRemainingCoolerMinutes;
    private List<Long> imMaterialAllocationPkList;
    private String massComments;
    private Long attachmentGroup;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date newHandlingLifeExpirationDate;
    private Long newRemainingHandlingLifeMinutes;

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

    public Date getNewMatHandLifeExpirationDate() {
        return newMatHandLifeExpirationDate;
    }

    public void setNewMatHandLifeExpirationDate(Date newMatHandLifeExpirationDate) {
        this.newMatHandLifeExpirationDate = newMatHandLifeExpirationDate;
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

    public String getMassComments() {
        return massComments;
    }

    public void setMassComments(String massComments) {
        this.massComments = massComments;
    }

    public Long getAttachmentGroup() {
        return attachmentGroup;
    }

    public void setAttachmentGroup(Long attachmentGroup) {
        this.attachmentGroup = attachmentGroup;
    }

    public Date getNewHandlingLifeExpirationDate() {
        return newHandlingLifeExpirationDate;
    }

    public void setNewHandlingLifeExpirationDate(Date newHandlingLifeExpirationDate) {
        this.newHandlingLifeExpirationDate = newHandlingLifeExpirationDate;
    }

    public Long getNewRemainingHandlingLifeMinutes() {
        return newRemainingHandlingLifeMinutes;
    }

    public void setNewRemainingHandlingLifeMinutes(Long newRemainingHandlingLifeMinutes) {
        this.newRemainingHandlingLifeMinutes = newRemainingHandlingLifeMinutes;
    }
}
