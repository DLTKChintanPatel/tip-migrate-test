// LINT_TAG FD015362AFC30049A3D09EEBE9EB6D0C883AA74FD8965AA4687FDBD5997EAE5B
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.Date;

@Getter
@Setter
public class ViewTransactionDTO {
    //TCM_TRANSACTION
    private long tcmTransactionPk;
    private String lotCode;
    private String container;
    private String inventoryStatus;
    private String toolNum;
    private String poNumber;
    private Long poReleaseNum;
    private Long poLine;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateOfInventory;
    private String receivedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date shelfLifeExpirationDate;
    private Long requalificationPerformed;
    private Long remainingRoomMinutes;
    private String receiverNumber;
    private Date dateReceiverCompleted;
    private String inspectedBy;
    private String receiverDisposition;
    private String certificateNumber;
    private String preReleaseNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date shelfLifeWipExpirationDate;
    private String revisedBy;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateRevised;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date roomTemperatureExpirationDate;
    private String businessUnit;
    private String inventoryItemNumber;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date coolerExpirationDate;
    private String workOrder;
    private String locationCode;
    private String parentInventoryItemNumber;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date handlingLifeExpirationDate;
    private Long handlingLifeMinutes;
    private Long remainingHandlingLifeMinutes;

    //RI_PO_LINE_ITEM
    private String supplier;
    private String siteCode;
    private String partNumber;
    
    //G_VENDOR
    //Supplier Name
    private String vName;
    
    //G_ITEM_MASTER
    private String partPlanner;
    private String partBuyer;
    private String msdsNumber;
    private String partDesc;
    private String mslLevel;
    private Long shelfLife;
    
    
    //G_ITEM_MASTER_EXT
    private String cureType;
    private Long roomLifeMinutes;
    private Long requalificationLimit;
    
    //Additional fields
    private boolean requalificationsAllowed;
    private Long transactionSn;
    private String statusType;

    private String stockRoomLocation;
    public ViewTransactionDTO() {
        
    }
    
    public ViewTransactionDTO(Object[] element) {
        int i = 0;
        this.tcmTransactionPk = ((BigDecimal)element[i++]).longValue();
        this.lotCode = (String)element[i++];
        this.container = (String)element[i++];
        this.inventoryStatus = (String)element[i++];
        this.toolNum = (String)element[i++];
        this.poNumber = (String)element[i++];
        this.poReleaseNum = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.poLine = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.dateOfInventory = (Date)element[i++];
        this.receivedBy = (String)element[i++];
        this.shelfLifeExpirationDate = (Date)element[i++];
        this.requalificationPerformed = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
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
        this.partPlanner = (String)element[i++];
        this.partBuyer = (String)element[i++];
        this.msdsNumber = (String)element[i++];
        this.partDesc =  (String)element[i++];
        this.mslLevel = (String)element[i++];
        this.shelfLife = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.cureType = (String)element[i++];
        this.roomLifeMinutes = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.requalificationLimit = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.transactionSn = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;i++;
        this.statusType = (String) element[i++];
        this.shelfLifeWipExpirationDate = (Date)element[i++];
        this.remainingHandlingLifeMinutes = element[i]!= null? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.handlingLifeExpirationDate = (Date) element[i++];
        this.handlingLifeMinutes = element[i]!= null? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.dateRevised = (Date) element[i++];
        this.revisedBy = (String) element[i++];
        this.roomTemperatureExpirationDate = (Date) element[i++];
        this.workOrder = (String)element[i++];
        this.locationCode = (String)element[i++];
        this.stockRoomLocation = (String)element[i++];
        this.parentInventoryItemNumber = (String)element[i++];
        if(this.requalificationLimit != null && this.requalificationPerformed != null) {
            this.requalificationsAllowed = (this.requalificationLimit - this.requalificationPerformed) > 0;
        }

    }
}
