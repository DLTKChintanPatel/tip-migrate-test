// LINT_TAG 8AE5DD94DA2566CD4C184DE16115734D49BD977785EDE360A23E99621A0BE93F
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.UnixDateDeserializer;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.sql.Timestamp;
import java.util.Date;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;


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
        setPoNumber((String) rawQResult[11]);
        this.setPoLineNumber((BigDecimal) rawQResult[12]);
        this.setReceiverNumber((String) rawQResult[13]);
        this.setDateOfManufacture((Date) rawQResult[14]);
        this.setDateOfReceipt((Date) rawQResult[15]);
        this.setRoomLifeMinutes((BigDecimal) rawQResult[16]);
        this.setMaterialHandlingMinutes((BigDecimal) rawQResult[17]);
        this.setStockRoomLocation((String) rawQResult[18]);
        this.setTransactionSN((BigDecimal) rawQResult[19]);
        this.setCommentMtsn((BigDecimal) rawQResult[20]);
        this.setDateReceiverCompleted((Date) rawQResult[21]);
        this.setToolNum((String) rawQResult[22]);
        this.setRequalificationLimit((BigDecimal) rawQResult[23]);
        this.setRequalificationPerformed((BigDecimal) rawQResult[24]);
        this.setRemainingHandlingLifeMinutes((BigDecimal) rawQResult[25]);
        this.setStorageLifeExpirationDate((Date) rawQResult[26]);
        this.setRemainingContainerQty((BigDecimal) rawQResult[27]);
        this.setHandlingLifeMinutes((BigDecimal) rawQResult[28]);
        setInventoryStatus((String) rawQResult[29]);
        setAllocationStatus((String) rawQResult[30]);
        setInvStatDesc((String) rawQResult[31]);
        setAllocStatDesc((String) rawQResult[32]);
        setShelfLifeCalcDateTypeDisplayValue(EnumTypes.SHELF_LIFE_CALC_DATE_TYPE.getDisplayValue((String) rawQResult[32]));
    }
}
