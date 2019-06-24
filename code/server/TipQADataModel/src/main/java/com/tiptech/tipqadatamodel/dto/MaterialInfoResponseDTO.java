// LINT_TAG 39A4A14A8C0659B8EDD7F402D7CD683D15FF2B098A7497B83E399A8E4D769ACB
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.math.BigDecimal;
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
    private BigDecimal remainingRoomMinutes;

    public MaterialInfoResponseDTO(Object[] rawQResult) {
        setDescription((String)rawQResult[1]);
        setPartNumber((String)rawQResult[2]);
        setSupplier((String)rawQResult[3]);
        setSiteCode((String)rawQResult[4]);
        setInAt(new Date(((Timestamp) rawQResult[5]).getTime()));
        setLotCode(Long.parseLong((String)rawQResult[6]));
        setContainerCode((String)rawQResult[7]);
        setExpiresAt(new Date(((Timestamp) rawQResult[8]).getTime()));
        setRemainingRoomMinutes((BigDecimal) rawQResult[9]);
    }
}
