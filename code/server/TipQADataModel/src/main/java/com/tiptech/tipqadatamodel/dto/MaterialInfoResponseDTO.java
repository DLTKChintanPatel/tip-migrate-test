// LINT_TAG 8AE5DD94DA2566CD4C184DE16115734D49BD977785EDE360A23E99621A0BE93F
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.UnixDateDeserializer;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.sql.Timestamp;
import java.util.Date;
import static java.util.Objects.isNull;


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

    private String poNumber;
    private String receiverNumber;
    @JsonDeserialize(using = UnixDateDeserializer.class)
    private Date dateOfManufacture;
    private Date dateOfReceipt;
    private BigDecimal poLineNumber;
    private BigDecimal roomLifeMinutes;
    private BigDecimal materialHandlingMinutes;
    private String stockRoomLocation;
    private BigDecimal transactionSN;
    private BigDecimal commentMtsn;
    private Date dateReceiverCompleted;
    private String toolNum;
    private BigDecimal requalificationLimit;
    private BigDecimal requalificationPerformed;
    private Date storageLifeExpirationDate;
    private BigDecimal  remainingHandlingLifeMinutes;
    private BigDecimal remainingContainerQty;
    private BigDecimal handlingLifeMinutes;
    private String inventoryStatus;
    private String allocationStatus;
    private String InvStatDesc;
    private String AllocStatDesc;
    private String shelfLifeCalcDateTypeDisplayValue;

    public MaterialInfoResponseDTO(Object[] rawQResult) {
        int i = 1;
        this.setDescription((String)rawQResult[i++]);
        this.setPartNumber((String)rawQResult[i++]);
        this.setSupplier((String)rawQResult[i++]);
        this.setSiteCode((String)rawQResult[i++]);
        this.setInAt(new Date(((Timestamp) rawQResult[i++]).getTime()));
        this.setLotCode((String)rawQResult[i++]);
        this.setContainerCode((String)rawQResult[i++]);
        this.setExpiresAt(!isNull(rawQResult[i]) ? new Date(((Timestamp) rawQResult[i]).getTime()) : null);
        i++;
        this.setRemainingRoomMinutes((BigDecimal) rawQResult[i++]);
        this.setWorkOrder((String)rawQResult[i++]);
        this.setPoNumber((String) rawQResult[i++]);
        this.setPoLineNumber((BigDecimal) rawQResult[i++]);
        this.setReceiverNumber((String) rawQResult[i++]);
        this.setDateOfManufacture((Date) rawQResult[i++]);
        this.setDateOfReceipt((Date) rawQResult[i++]);
        this.setRoomLifeMinutes((BigDecimal) rawQResult[i++]);
        this.setMaterialHandlingMinutes((BigDecimal) rawQResult[i++]);
        this.setStockRoomLocation((String) rawQResult[i++]);
        this.setTransactionSN((BigDecimal) rawQResult[i++]);
        this.setCommentMtsn((BigDecimal) rawQResult[i++]);
        this.setDateReceiverCompleted((Date) rawQResult[i++]);
        this.setToolNum((String) rawQResult[i++]);
        this.setRequalificationLimit((BigDecimal) rawQResult[i++]);
        this.setRequalificationPerformed((BigDecimal) rawQResult[i++]);
        this.setRemainingHandlingLifeMinutes((BigDecimal) rawQResult[i++]);
        this.setStorageLifeExpirationDate((Date) rawQResult[i++]);
        this.setRemainingContainerQty((BigDecimal) rawQResult[i++]);
        this.setHandlingLifeMinutes((BigDecimal) rawQResult[i++]);
        this.setInventoryStatus((String) rawQResult[i++]);
        this.setAllocationStatus((String) rawQResult[i++]);
        this.setInvStatDesc((String) rawQResult[i++]);
        this.setAllocStatDesc((String) rawQResult[i++]);
        if(!isNull(rawQResult[i])) {
            this.setShelfLifeCalcDateTypeDisplayValue(EnumTypes.SHELF_LIFE_CALC_DATE_TYPE.getDisplayValue((String) rawQResult[i]));
        }
    }
}
