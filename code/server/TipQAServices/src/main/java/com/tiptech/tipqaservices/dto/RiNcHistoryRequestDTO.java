// LINT_TAG 224141132A71934E9E4AE6E8641EE706FD3D55D096E325E2C7A2B2625A1CFC42
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class RiNcHistoryRequestDTO extends RequestDTO {

    private String businessUnit;
    private String partNumber;
    private boolean showLimitedRecord;

    public RiNcHistoryRequestDTO() {
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public boolean isShowLimitedRecord() {
        return showLimitedRecord;
    }

    public void setShowLimitedRecord(boolean showLimitedRecord) {
        this.showLimitedRecord = showLimitedRecord;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(StringUtils.isEmpty(getPartNumber())) {
            message = addMessage(message, "\nPart Number : ");
            message.append(getPartNumber());
        }
        return message;
    }

}
