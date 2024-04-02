// LINT_TAG 904DAD4B039588A40089AAFF8B7071DFC5ED7646028A5B22A2C3A3D70B185F88
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.UnixDateDeserializer;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.Date;

@Getter
@Setter
public class TcmBondingMaterialLabelDTO extends BaseRequestDTO {
    private String inventoryItemNumber;
    private String partNumber;
    private String partDesc;
    private BigDecimal minimumWarmUpMinutes;
    private String supplier;
    private String siteCode;
    private String lotCode;
    private String container;
    private String receiverDisposition;
    @JsonDeserialize(using = UnixDateDeserializer.class)
    private Date dateReceiverCompleted; // Date Inscpection Completed
    private String inspectedBy;
    @JsonDeserialize(using = UnixDateDeserializer.class)
    private Date dateOfInventory;
    @JsonDeserialize(using = UnixDateDeserializer.class)
    private Date inDate;
    @JsonDeserialize(using = UnixDateDeserializer.class)
    private Date outDate;
    private String certificateNumber;
    @JsonDeserialize(using = UnixDateDeserializer.class)
    private Date shelfLifeExpirationDate;
    @JsonDeserialize(using = UnixDateDeserializer.class)
    private Date roomTemperatureExpirationDate;
    private String preReleaseNumber;
    private BigDecimal remainingRoomMinutes;
    @JsonDeserialize(using = UnixDateDeserializer.class)
    private Date currentDate; // print on
    private String concatenatedSupplierSiteCode;
    @JsonDeserialize(using = UnixDateDeserializer.class)
    private Date expirationTime;
    private String workOrder;
    private String poNumber;
    private String receiverNumber;
    @JsonDeserialize(using = UnixDateDeserializer.class)
    private Date dateOfManufacture;
    private Date dateOfReceipt;
    private BigDecimal poLineNumber;
    private BigDecimal roomLifeMinutes;
    private BigDecimal materialHandlingMinutes;
    private BigDecimal transactionSN;
    private BigDecimal commentMtsn;
    private String locationCode;
    private BigDecimal requalificationLimit;
    private BigDecimal requalificationPerformed;
    private String inventoryStatus;
    private String allocationStatus;
    private String allocDescription;
    private String invStatDescription;
    private BigDecimal remainingQuantity;
    private BigDecimal handlingLifeMinutes;
    @JsonDeserialize(using = UnixDateDeserializer.class)
    private Date handlingLifeExpirationDate;
    private Date storageLifeExpirationDate;
    private BigDecimal  remainingHandlingLifeMinutes;
    private String shelfLifeCalcDateTypeDisplayValue;

    public TcmBondingMaterialLabelDTO() {
    }

    public TcmBondingMaterialLabelDTO(Object[] element) {
        int i = 0;
        this.inventoryItemNumber = (String) element[i++];
        this.partNumber = (String) element[i++];
        this.partDesc = (String) element[i++];
        this.minimumWarmUpMinutes = (BigDecimal) element[i++];
        this.supplier = (String) element[i++];
        this.siteCode = (String) element[i++];
        this.lotCode = (String) element[i++];
        this.container = (String) element[i++];
        this.receiverDisposition = (String) element[i++];
        this.dateReceiverCompleted = (Date) element[i++];
        this.inspectedBy = (String) element[i++];
        this.dateOfInventory = (Date) element[i++];
        this.inDate = (Date) element[i++];
        this.outDate = (Date) element[i++];
        this.certificateNumber = (String) element[i++];
        this.shelfLifeExpirationDate = (Date) element[i++];
        this.roomTemperatureExpirationDate = (Date) element[i++];
        this.preReleaseNumber = (String) element[i++];
        this.remainingRoomMinutes = (BigDecimal) element[i++];
        this.workOrder = (String) element[i++];
        this.poNumber = (String) element[i++];
        this.poLineNumber = (BigDecimal) element[i++];
        this.receiverNumber = (String) element[i++];
        this.dateOfManufacture = (Date) element[i++];
        this.dateOfReceipt = (Date) element[i++];
        this.roomLifeMinutes = (BigDecimal) element[i++];
        this.materialHandlingMinutes = (BigDecimal) element[i++];
        this.locationCode = (String) element[i++];
        this.transactionSN = (BigDecimal) element[i++];
        this.commentMtsn = (BigDecimal) element[i++];
        this.requalificationLimit = (BigDecimal) element[i++];
        this.requalificationPerformed = (BigDecimal) element[i++];
        this.inventoryStatus = (String) element[i++];
        this.allocationStatus = (String) element[i++];
        this.invStatDescription = (String) element[i++];
        this.allocDescription = (String) element[i++];
        this.remainingQuantity = (BigDecimal) element[i++];
        this.handlingLifeMinutes = (BigDecimal) element[i++];
        this.handlingLifeExpirationDate = (Date) element[i++];
        this.remainingHandlingLifeMinutes = (BigDecimal) element[i++];
        this.storageLifeExpirationDate = (Date) element[i++];
        this.shelfLifeCalcDateTypeDisplayValue = EnumTypes.SHELF_LIFE_CALC_DATE_TYPE.getDisplayValue((String) element[i++]);
    }
}
