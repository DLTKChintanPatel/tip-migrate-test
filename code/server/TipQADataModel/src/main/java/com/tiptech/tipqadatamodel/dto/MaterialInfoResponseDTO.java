// LINT_TAG A2F26E3D340BA3AD32F7DC8CD039DB94E4E34E513450BBCCACCFC0998B99ED1B
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.sql.Timestamp;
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
    @JsonProperty
    private String siteCode;
    @JsonProperty(value = "dateOfInventory")
    private Date inAt;
    @JsonProperty
    private long lotCode;
    @JsonProperty
    private String containerCode;
    @JsonProperty(value = "dateOfExpiration")
    private Date expiresAt;

    public MaterialInfoResponseDTO(Object[] rawQResult) {
        setDescription((String)rawQResult[1]);
        setPartNumber((String)rawQResult[2]);
        setSupplier((String)rawQResult[3]);
        setSiteCode((String)rawQResult[4]);
        setInAt(new Date(((Timestamp) rawQResult[5]).getTime()));
        setLotCode(Long.parseLong((String)rawQResult[6]));
        setContainerCode((String)rawQResult[7]);
        setExpiresAt(new Date(((Timestamp) rawQResult[8]).getTime()));
    }
}
