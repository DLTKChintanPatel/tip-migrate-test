// LINT_TAG 51F392921089A8E1ED3C54F8B82164D8472A972CCD93012CBEE6A93A1736C927
package com.tiptech.tipqadatamodel.domain;

import lombok.Getter;
import lombok.Setter;
import java.util.Date;

@Getter
@Setter
public class TcmTransaction extends DomainBase {

    private String lotCode;
    private String container;
    private String inventoryStatus;
    private String toolNum;
    private String poNumber;
    private Long poReleaseNum;
    private Long poLine;
    private Date dateOfInventory;
    private String receivedBy;
    private Date shelfLifeExpirationDate;
    private Long requalificationPerformed;
    private Long remainingRoomMinutes;
    private String receiverNumber;
    private Date dateReceiverCompleted;
    private String inspectedBy;
    private String receiverDisposition;
    private String certificateNumber;
    private String preReleaseNumber;
    private String revisedBy;
    private Date dateRevised;
    private String allocationStatus;
    private Date roomTemperatureExpirationDate;
    private String statusType;
    private String inventoryItemNumber;
    private String businessUnit;
    private long tcmTransactionPk;
    private Date inDate;
    private Date outDate;
    private String locationCode;

}
