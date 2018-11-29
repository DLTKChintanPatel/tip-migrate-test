// LINT_TAG FCB587CA057F903249A7405B3C6F54214C2BAA71681482B6904B1E129A981FC5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import java.util.List;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class RITransactListRequestDTO extends RequestDTO {

    private long risn;
    private String businessUnit;
    private List<RiTransact> transactList;
    private List<String> userAcceptedWarnings;
    boolean serialOnly;

    public RITransactListRequestDTO() {
    }

    public long getRisn() {
        return risn;
    }

    public void setRisn(long risn) {
        this.risn = risn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<RiTransact> getTransactList() {
        return transactList;
    }

    public void setTransactList(List<RiTransact> transactList) {
        this.transactList = transactList;
    }

    public List<String> getUserAcceptedWarnings() {
        return userAcceptedWarnings;
    }

    public void setUserAcceptedWarnings(List<String> userAcceptedWarnings) {
        this.userAcceptedWarnings = userAcceptedWarnings;
    }

    public boolean isSerialOnly() {
        return serialOnly;
    }

    public void setSerialOnly(boolean serialOnly) {
        this.serialOnly = serialOnly;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(getRisn() == 0) {
            message = addMessage(message, "\nRISN : ");
            message.append(getRisn());
        }
        if(getTransactList() == null || getTransactList().isEmpty()) {
            message = addMessage(message, "\nTransact List : no records.");
        }
        return message;
    }

}
