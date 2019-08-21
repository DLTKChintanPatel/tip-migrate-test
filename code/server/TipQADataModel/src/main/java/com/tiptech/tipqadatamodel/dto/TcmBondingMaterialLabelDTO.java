// LINT_TAG 35A213296E4DD65ED041962DC3B87012ECCA38C27BDADDA7E0A757E514C5FE5E
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.tiptech.tipqadatamodel.util.UnixDateDeserializer;
import java.math.BigDecimal;
import java.util.Date;
import lombok.Getter;
import lombok.Setter;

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
    }
}
