// LINT_TAG 535C043BEA3D78959A7D743D0ABD45BC90376FD8B496A97FCBECB505AD3E588E
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.Date;

@Getter
@Setter
public class SfeMaterialAllocationDTO {
    //IM_MATERIAL_ALLOCATION
    private String workOrder;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date coolerExpirationDate;
    private Long remainingCoolerMinutes;

    //TCM_INVENTORY
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date shelfLifeExpirationDate;

    //TCM_TRANSACTION
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date roomTemperatureExpirationDate;

    public SfeMaterialAllocationDTO() { }
    public SfeMaterialAllocationDTO(Object[] element) {
        int i = 0;
        this.workOrder = (String)element[i++];
        this.coolerExpirationDate = (Date) element[i++];
        this.remainingCoolerMinutes = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.shelfLifeExpirationDate = (Date)element[i++];
        this.roomTemperatureExpirationDate = (Date)element[i++];
    }
}
