package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.Date;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
public class MaterialInfoResponseDTO {
    @JsonProperty
    private String workOrder;
    @JsonProperty
    private String partNumber;
    @JsonProperty
    private List<Child> children;

    public MaterialInfoResponseDTO(Object[] rawQueryResult){
        setWorkOrder((String) rawQueryResult[0]);
//        setPartNumber();
//        setChildren();
    }
}

@Getter
@Setter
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
    private Date shelfExipiresAt;
    @JsonProperty
    private Date roomExipiresAt;
    @JsonProperty
    private String preReleaseNumber;
    @JsonProperty
    private String author;
}
