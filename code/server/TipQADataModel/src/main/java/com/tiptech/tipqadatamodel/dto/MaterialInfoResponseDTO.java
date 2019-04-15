package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import sun.reflect.generics.reflectiveObjects.NotImplementedException;

import java.util.Date;

@Getter
@Setter
@NoArgsConstructor
public class MaterialInfoResponseDTO {
    @JsonProperty(value = "desc")
    private String description;
    @JsonProperty(value = "partNumber")
    private String partNumber;
    @JsonProperty(value = "supplier")
    private String supplier;
    @JsonProperty(value = "dateOfInventory")
    private Date inAt;
    @JsonProperty
    private long lotCode;
    @JsonProperty
    private int containerCode;
    @JsonProperty(value = "dateOfExpiration")
    private Date expiresAt;

    public MaterialInfoResponseDTO(Object[] rawQResult) {
        throw new NotImplementedException();
    }
}
