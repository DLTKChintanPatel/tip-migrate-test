// LINT_TAG 5A14ECAFBED9FEC0835B732A419AEF329CCDE47D72FB7CBFE557D464911FC6AC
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
    private String lotCode;
    @JsonProperty
    private String containerCode;
    @JsonProperty(value = "expirationDate")
    private Date expiresAt;
    private BigDecimal remainingRoomMinutes;
    @JsonProperty(value = "workOrder")
    private String workOrder;

    public MaterialInfoResponseDTO(Object[] rawQResult) {
        setDescription((String)rawQResult[1]);
        setPartNumber((String)rawQResult[2]);
        setSupplier((String)rawQResult[3]);
        setSiteCode((String)rawQResult[4]);
        setInAt(new Date(((Timestamp) rawQResult[5]).getTime()));
        setLotCode((String)rawQResult[6]);
        setContainerCode((String)rawQResult[7]);
        setExpiresAt(rawQResult[8] != null ? new Date(((Timestamp) rawQResult[8]).getTime()) : null);
        setRemainingRoomMinutes((BigDecimal) rawQResult[9]);
        setWorkOrder((String)rawQResult[10]);
    }
}
