// LINT_TAG 18B730637B7FC28A75FB0E1E6EF43DE19394442859A4296BF8775CAB2CBE402E
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.Getter;
import lombok.Setter;

import java.sql.Timestamp;
import java.util.Arrays;
import java.util.Date;
import java.util.Objects;

@Getter
@Setter
public class MaterialInfoQueryResultDTO extends Child {
    @JsonIgnore
    private String parentWorkOrder;
    @JsonIgnore
    private String parentPartNumber;

    public MaterialInfoQueryResultDTO(Object[] rawQueryResult) {
        setParentWorkOrder((String) rawQueryResult[0]);
        setParentPartNumber((String) rawQueryResult[1]);
        setWorkOrder((String) rawQueryResult[2]);
        setPartNumber((String) rawQueryResult[3]);
        setPartDescription((String) rawQueryResult[4]);
        setMaterialSupplier((String) rawQueryResult[5]);
        setInventoryItemNumber((String) rawQueryResult[6]);
        if (!Objects.isNull(Arrays.asList(rawQueryResult).get(7))){
            setShelfExpiresAt(new Date(((Timestamp) rawQueryResult[7]).getTime()));
	}
        if (!Objects.isNull(Arrays.asList(rawQueryResult).get(8))){
            setRoomExpiresAt(new Date(((Timestamp) rawQueryResult[8]).getTime()));
        }
        setPreReleaseNumber((String) rawQueryResult[9]);
        setAuthor((String) rawQueryResult[10]);
        setOven((String) rawQueryResult[11]);
    }
}
