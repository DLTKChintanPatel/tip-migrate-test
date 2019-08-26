// LINT_TAG 82A8BFE076DC5C581132F8938BE25BA3E1ED28DB98AF12DB61D93C38D98AE75F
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
        if(rawQueryResult.length > 10) {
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
        } else {
            setParentWorkOrder((String) rawQueryResult[0]);
            setParentPartNumber((String) rawQueryResult[1]);
            setPartNumber((String) rawQueryResult[1]);
            setPartDescription((String) rawQueryResult[9]);
            setMaterialSupplier((String) rawQueryResult[2]);
            setInventoryItemNumber((String) rawQueryResult[3]);
            if (!Objects.isNull(Arrays.asList(rawQueryResult).get(4))){
                setShelfExpiresAt(new Date(((Timestamp) rawQueryResult[4]).getTime()));
            }
            if (!Objects.isNull(Arrays.asList(rawQueryResult).get(5))){
                setRoomExpiresAt(new Date(((Timestamp) rawQueryResult[5]).getTime()));
            }
            setPreReleaseNumber((String) rawQueryResult[6]);
            setAuthor((String) rawQueryResult[7]);
            setOven((String) rawQueryResult[8]);            
        }
    }
}
