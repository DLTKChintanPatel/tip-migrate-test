// LINT_TAG 177FEFCB417C919F26229A8384516AF988EE7BAB1AEB489F2F92661FD5C3E2A8
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;
import lombok.Getter;
import lombok.Setter;

import java.util.Date;

@Getter
@Setter
public class MaterialAllocationDTO {
    //IM_MATERIAL_ALLOCATION
    private long imMaterialAllocationPk;
    private String workOrder;
    private String inventoryItemNumber;
    private String allocationStatus;
    private String whoModified;
    private Date dateModified;
    private String businessUnit;
    private Date coolerExpirationDate;
    private Long remainingCoolerMinutes;
    private String suppressMatAllocToHost;
    private Long remRoomMinAtCure;
    
    //TCM_INVENTORY
    private String inventoryStatus;
    private String lotCode;
    private String container;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date shelfLifeExpirationDate;
    private Long remainingRoomMinutes;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date shelfLifeWipExpirationDate;
    private Date lifeLimitExpDate;
    
    //G_WORK_ORDER
    private String partNumber;
    
    //G_ITEM_MASTER
    private String partDesc;
    
    //G_ITEM_MASTER_EXT
    private Long shelfLifeWarningDays;
    
    
    
    //TCM_TRANSACTION
    private String preReleaseNumber;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date roomTemperatureExpirationDate;
    
    //TCM_INV_STAT
    private String preReleaseState;
    private String status;
    
    //Additional Fields
    private boolean showSelfLifeExpirationWarning;
    private long selfLifeExpirationHours;
    private BigDecimal llQuantity;
    
    public MaterialAllocationDTO() {
        
    }
    
    public MaterialAllocationDTO(Object[] element) {
        int i = 0;
        this.imMaterialAllocationPk = ((Number)element[i++]).longValue();
        this.workOrder = (String)element[i++];
        this.inventoryItemNumber = (String)element[i++];
        this.allocationStatus = (String)element[i++];
        this.whoModified = (String)element[i++];
        this.dateModified = (Date)element[i++];
        this.businessUnit = (String)element[i++];
        this.inventoryStatus = (String)element[i++];
        this.lotCode = (String)element[i++];
        this.container = (String)element[i++];
        this.shelfLifeExpirationDate = (Date)element[i++];
        Number remainingRoomMinsNumber = ((Number)element[i++]);
        this.remainingRoomMinutes = ((remainingRoomMinsNumber != null) ? remainingRoomMinsNumber.longValue() : 0L);
        this.partNumber = (String)element[i++];
        this.partDesc = (String)element[i++];
        this.shelfLifeWarningDays = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.preReleaseNumber = (String)element[i++];
        this.roomTemperatureExpirationDate = (Date)element[i++];
        this.coolerExpirationDate = (Date) element[i++];
        this.remainingCoolerMinutes = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.suppressMatAllocToHost = element[i] != null ? ((String)element[i]) : "F";
        i++;
        this.llQuantity = (BigDecimal)element[i++];
        this.lifeLimitExpDate = (Date) element[i++];
        this.remRoomMinAtCure =  element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
    }
}
