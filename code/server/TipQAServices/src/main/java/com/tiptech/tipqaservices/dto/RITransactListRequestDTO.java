// LINT_TAG CCC885F57D93910B75DB47EB50E13377C4AA4AA20AEB0A038FEE7BA02D620D56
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
