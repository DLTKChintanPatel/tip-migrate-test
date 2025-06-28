// LINT_TAG 870E7EC09F1B2355D456B95FA15C030C02DECD4AB4A1E877D56C8B0810F8E1D9
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;
import com.tiptech.tipqadatamodel.util.UnixDateDeserializer;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
public class WOMaterialInfoResponseDTO {
    @JsonProperty
    private String workOrder;
    @JsonProperty
    private String partNumber;
    @JsonProperty
    @JsonDeserialize(using = UnixDateDeserializer.class)
    private Date utc;
    @JsonProperty
    private long earliestNonCuredAt;
    @JsonProperty
    private boolean cured;
    @JsonProperty
    private List<Child> children;


    public WOMaterialInfoResponseDTO(String workOrder, Date currentDate) {
        setWorkOrder(workOrder);
        setUtc(currentDate);
        setChildren(new ArrayList<>());
    }

    public void appendChild(MaterialInfoQueryResultDTO child) {
        children.add(new Child(child));
    }
}

@Getter
@Setter
@NoArgsConstructor
class Child {
    @JsonProperty
    private String workOrder;
    @JsonProperty
    private String partNumber;
    @JsonProperty
    private String partDescription;
    @JsonProperty
    private String materialSupplier;
    @JsonProperty
    private String inventoryItemNumber;
    @JsonProperty
    @JsonDeserialize(using = UnixDateDeserializer.class)
    private Date shelfExpiresAt;
    @JsonProperty
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UnixDateDeserializer.class)
    private Date roomExpiresAt;
    @JsonProperty
    private String preReleaseNumber;
    @JsonProperty
    private String author;
    @JsonProperty
    private String oven;
    private String remainingRoomMinutes;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UnixDateDeserializer.class)
    private Date materialHandlingExpirationDate;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date handlingLifeExpiresAt;

    Child(MaterialInfoQueryResultDTO dto) {
        setWorkOrder(dto.getWorkOrder());
        setPartNumber(dto.getPartNumber());
        setPartDescription(dto.getPartDescription());
        setMaterialSupplier(dto.getMaterialSupplier());
        setInventoryItemNumber(dto.getInventoryItemNumber());
        setShelfExpiresAt(dto.getShelfExpiresAt());
        setRoomExpiresAt(dto.getRoomExpiresAt());
        setPreReleaseNumber(dto.getPreReleaseNumber());
        setAuthor(dto.getAuthor());
        setOven(dto.getOven());
    }
}

