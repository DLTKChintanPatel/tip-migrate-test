// LINT_TAG 6610B1EC12231145D279172C25D17A2F5217E59C3BD669B177D58F639A3B0120
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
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


    public WOMaterialInfoResponseDTO(String workOrder) {
        setWorkOrder(workOrder);
        setUtc(new Date());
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
    private long remainingRoomMinutes;
    @JsonProperty
    private String preReleaseNumber;
    @JsonProperty
    private String author;
    @JsonProperty
    private String oven;
    @JsonProperty
    @JsonDeserialize(using = UnixDateDeserializer.class)
    private Date roomExpire;
    @JsonProperty
    private Date transactionOut;
    @JsonProperty
    private Date roomExpiresAt;

    Child(MaterialInfoQueryResultDTO dto) {
        setWorkOrder(dto.getWorkOrder());
        setPartNumber(dto.getPartNumber());
        setPartDescription(dto.getPartDescription());
        setMaterialSupplier(dto.getMaterialSupplier());
        setInventoryItemNumber(dto.getInventoryItemNumber());
        setShelfExpiresAt(dto.getShelfExpiresAt());
        setRemainingRoomMinutes(dto.getRemainingRoomMinutes());
        setPreReleaseNumber(dto.getPreReleaseNumber());
        setAuthor(dto.getAuthor());
        setOven(dto.getOven());
        setRoomExpiresAt(new Date(dto.getRemainingRoomMinutes()*60*1000 + dto.getTransactionOut().getTime()));
    }
}

