// LINT_TAG 408AEF9977F97E5A06B6087BEEBD43012E5A551AC2748CC8D00AFCB80E99A8F5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class GtPwadminRequestDTO extends RequestDTO {

    private String businessUnit;
    private String gtype;
    private String stockRoom;

    public GtPwadminRequestDTO() {
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(StringUtils.isEmpty(getGtype())) {
            message = addMessage(message, "\ngtype : ");
            message.append(getGtype());
        }
        if(StringUtils.isEmpty(getStockRoom())) {
            message = addMessage(message, "\nStock Room : ");
            message.append(getStockRoom());
        }
        return message;
    }

    @Override
    public String toString() {
        return "GtPwadminRequestDTO{" + "businessUnit=" + businessUnit + ", gtype=" + gtype + ", stockRoom=" + stockRoom + '}';
    }

}
