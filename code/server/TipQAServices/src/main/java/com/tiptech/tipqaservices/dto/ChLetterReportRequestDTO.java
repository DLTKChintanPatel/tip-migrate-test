// LINT_TAG 16E4ABD4482351E6B336382540E66EDD8EFCD60FA82AB770767F0498A9B63681
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

public class ChLetterReportRequestDTO extends RequestDTO {

    private String chnumber;
    private String businessUnit;
    private String letterType;
    private String letterBusinessUnit;
    private boolean includeGraphic;
    private String requestedBy;
    private boolean showName;

    public ChLetterReportRequestDTO() {
    }

    public String getChnumber() {
        return chnumber;
    }

    public void setChnumber(String chnumber) {
        this.chnumber = chnumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLetterType() {
        return letterType;
    }

    public void setLetterType(String letterType) {
        this.letterType = letterType;
    }

    public String getLetterBusinessUnit() {
        return letterBusinessUnit;
    }

    public void setLetterBusinessUnit(String letterBusinessUnit) {
        this.letterBusinessUnit = letterBusinessUnit;
    }

    public boolean isIncludeGraphic() {
        return includeGraphic;
    }

    public void setIncludeGraphic(boolean includeGraphic) {
        this.includeGraphic = includeGraphic;
    }

    public String getRequestedBy() {
        return requestedBy;
    }

    public void setRequestedBy(String requestedBy) {
        this.requestedBy = requestedBy;
    }

    public boolean isShowName() {
        return showName;
    }

    public void setShowName(boolean showName) {
        this.showName = showName;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(StringUtils.isEmpty(getChnumber())) {
            message = addMessage(message, "\nCH Number : ");
            message.append(getChnumber());
        }
        return message;
    }
}
