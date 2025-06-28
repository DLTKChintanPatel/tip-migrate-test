// LINT_TAG 1D6FCDC975FA0984F328BE9332AEA1AFBEE9FE9CB5D42573176E3DE5B3AB5F8D
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.Date;

import static java.util.Objects.isNull;

@Getter
@Setter
public class ViewAllocationDTO {
    //IM_MATERIAL_ALLOCATION
    private long imMaterialAllocationPk;
    private String workOrder;
    private String cureLoginId;
    private Date dateCured;
    private String ovenAutoclave;
    private String suppressMatAllocToHost;
    private String businessUnit;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date matHandlingExpLifeDate;
    private Long remHandlingLifeMinCure;
    private Long remRoomMinAtCure;
    private Long transactionSn;
    private BigDecimal issuedQuantity;
    private String location;
    private String invAbbrev;
    private String customerCode;
    private String transactionType;
    private String warehouse;
    private String reasonCode;
    
    //TCM_INVENTORY
    private String lotCode;
    private String container;
    private String inventoryStatus;
    private String toolNum;
    private String poNumber;
    private long poReleaseNum;
    private long poLine;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateOfInventory;
    private String receivedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date shelfLifeExpirationDate;
    private long requalificationPerformed;
    private Long remainingRoomMinutes;
    private String receiverNumber;
    private Date dateReceiverCompleted;
    private String inspectedBy;
    private String receiverDisposition;
    private String certificateNumber;
    private String preReleaseNumber;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date shelfLifeWipExpirationDate;
    private String inventoryItemNumber;
    private Long remainingCoolerMinutes;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date coolerExpirationDate;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date roomTemperatureExpirationDate;
    private String parentInventoryItemNumber;
    private Long commentMtsn;
    private Long attachmentGrp;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date handlingLifeExpirationDate;
    private Long remainingHandlingLifeMinutes;
    private Long handlingLifeMinutes;
    private Long remStagingLifeMinCure;
    private Long initialContainerQty;

    //RI_PO_LINE_ITEM
    private String supplier;
    private String siteCode;
    private String partNumber;

    //G_VENDOR
    //Supplier Name
    private String vName;

    //G_WORK_ORDER_OPERATION_STEPS
    private String operationCode;
    private Long stepOrder;
    private Long stepOrderSub;

    //G_ITEM_MASTER
    private String partDesc;
    private String partPlanner;
    private String partBuyer;
    private String mslLevel;
    private String msdsNumber;
    private Long shelfLife;


    //G_ITEM_MASTER_EXT
    private String cureType;
    private Long roomLifeMinutes;
    private Long requalificationLimit;
    
    // TCM_TRANSACTION
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateRevised;
    private String locationCode;

    //SN_LOWER_LEVEL
    private BigDecimal snIssuedQuantity;

    //Additional fields
    private boolean requalificationsAllowed;

    public ViewAllocationDTO() {

    }

    public ViewAllocationDTO(Object[] element) {
        int i= 0;
        this.imMaterialAllocationPk = ((BigDecimal)element[i]).longValue();
        i++;
        this.workOrder = (String)element[i++];
        this.cureLoginId = (String)element[i++];
        this.dateCured  = (Date)element[i++];
        this.ovenAutoclave = (String)element[i++];
        this.lotCode = (String)element[i++];
        this.container = (String)element[i++];
        this.inventoryStatus = (String)element[i++];
        this.toolNum = (String)element[i++];
        this.poNumber = (String)element[i++];
        this.poReleaseNum = element[i] != null ? ((BigDecimal)element[i]).longValue() : 0;
        i++;
        this.poLine = element[i] != null ? ((BigDecimal)element[i]).longValue() : 0;
        i++;
        this.dateOfInventory = (Date)element[i++];
        this.receivedBy = (String)element[i++];
        this.shelfLifeExpirationDate = (Date)element[i++];
        this.requalificationPerformed = element[i] != null ? ((BigDecimal)element[i]).longValue() : 0;
        i++;
        this.remainingRoomMinutes = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.receiverNumber = (String)element[i++];
        this.dateReceiverCompleted = (Date)element[i++];
        this.inspectedBy = (String)element[i++];
        this.receiverDisposition = (String)element[i++];
        this.certificateNumber = (String)element[i++];
        this.preReleaseNumber = (String)element[i++];
        this.supplier = (String)element[i++];
        this.siteCode = (String)element[i++];
        this.partNumber = (String)element[i++];
        this.vName = (String)element[i++];
        this.operationCode = (String)element[i++];
        this.stepOrder = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.stepOrderSub = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.partDesc = (String)element[i++];
        this.partPlanner = (String)element[i++];
        this.partBuyer = (String)element[i++];
        this.mslLevel = (String)element[i++];
        this.msdsNumber = (String)element[i++];
        this.shelfLife = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.cureType = (String)element[i++];
        this.roomLifeMinutes = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.requalificationLimit = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;

        if(this.requalificationLimit != null) {
            this.requalificationsAllowed = (this.requalificationLimit - this.requalificationPerformed) > 0;
        }
        this.shelfLifeWipExpirationDate = (Date)element[i++];
        this.suppressMatAllocToHost = element[i] == null ? "F" : (String)element[i];
        i++;
        this.coolerExpirationDate = (Date)element[i++];
        this.remainingCoolerMinutes = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.roomTemperatureExpirationDate = (Date)element[i++];
        this.matHandlingExpLifeDate = (Date)element[i++];
        this.remHandlingLifeMinCure = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i ++;
        this.transactionSn = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i ++;
        this.dateRevised = (Date)element[i++];
        this.remRoomMinAtCure =  element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.inventoryItemNumber = (String)element[i++];
        this.parentInventoryItemNumber = (String)element[i++];
        this.attachmentGrp = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.commentMtsn = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.issuedQuantity =  element[i] != null ? ((BigDecimal)element[i]) : null;
        i++;
        this.location = (String)element[i++];
        this.initialContainerQty =  element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.invAbbrev = (String)element[i++];
        this.warehouse = (String)element[i++];
        this.customerCode = (String)element[i++];
        this.transactionType = (String)element[i++];
        this.reasonCode = (String)element[i++];
        this.remainingHandlingLifeMinutes = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        if(isNull(this.remainingHandlingLifeMinutes)) {
            this.remainingHandlingLifeMinutes = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        }
        i++;
        this.handlingLifeExpirationDate = (Date)element[i];
        i++;
        if(isNull(this.handlingLifeExpirationDate)) {
            this.handlingLifeExpirationDate = (Date)element[i];
        }
        i++;
        this.handlingLifeMinutes = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.remStagingLifeMinCure = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.locationCode = (String)element[i++];
        this.snIssuedQuantity =  element[i] != null ? ((BigDecimal)element[i]) : null;
        i++;
    }
}
