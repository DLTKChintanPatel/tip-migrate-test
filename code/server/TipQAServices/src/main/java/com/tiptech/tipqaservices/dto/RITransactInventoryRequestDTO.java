// LINT_TAG 15BEAE25D30025056ED04B9DC132D9E46ABEB223B838CD71182A2DE7F7F8BEFD
/*
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class RITransactInventoryRequestDTO extends RequestDTO {
    private String businessUnit;
    private String receiverNum;
    private String partNumber;
    
    public RITransactInventoryRequestDTO() {}

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(StringUtils.isEmpty(getReceiverNum())) {
            message = addMessage(message, "\nReceiver Number : ");
            message.append(getReceiverNum());
        }
        if(StringUtils.isEmpty(getPartNumber())) {
            message = addMessage(message, "\nPart Number : ");
            message.append(getPartNumber());
        }
        return message;
    }
}
