// LINT_TAG 5E7BA84FF5B91DEC2889DDBD98AF13A69A07064A3DA690A0F40F930A4AB8777B
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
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
    
    //TCM_INVENTORY
    private String inventoryStatus;
    private String lotCode;
    private String container;
    private Date shelfLifeExpirationDate;
    private Long remainingRoomMinutes;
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
    private Date roomTemperatureExpirationDate;
    
    //TCM_INV_STAT
    private String preReleaseState;
    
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
        this.remainingRoomMinutes = ((Number)element[i++]).longValue();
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
    }
}
