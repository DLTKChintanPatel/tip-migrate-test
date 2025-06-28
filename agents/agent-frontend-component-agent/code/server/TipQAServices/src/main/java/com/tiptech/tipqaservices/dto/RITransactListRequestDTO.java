// LINT_TAG B799D8794B8E67F2C18E6118DEBA8083EC7BD714E723B8661E4F7482822ABF66
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import java.util.List;
import com.tiptech.tipqadatamodel.dto.RiModifyKeyDataUpdateDTO;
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
    private boolean deleteMissing;
    private List<RiModifyKeyDataUpdateDTO> riModifyKeyDataUpdateDTOList;
    private boolean doValidation;

    //For Skip RI
    private Boolean userAcceptedAllWarnings;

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

    public boolean isDeleteMissing() {
        return deleteMissing;
    }

    public void setDeleteMissing(boolean deleteMissing) {
        this.deleteMissing = deleteMissing;
    }

    public Boolean getUserAcceptedAllWarnings() {
        return userAcceptedAllWarnings;
    }

    public void setUserAcceptedAllWarnings(Boolean userAcceptedAllWarnings) {
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
    }

    public List<RiModifyKeyDataUpdateDTO> getRiModifyKeyDataUpdateDTOList() {
        return riModifyKeyDataUpdateDTOList;
    }

    public void setRiModifyKeyDataUpdateDTOList(List<RiModifyKeyDataUpdateDTO> riModifyKeyDataUpdateDTOList) {
        this.riModifyKeyDataUpdateDTOList = riModifyKeyDataUpdateDTOList;
    }

    public boolean isDoValidation() {
        return doValidation;
    }

    public void setDoValidation(boolean doValidation) {
        this.doValidation = doValidation;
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
//        if(getTransactList() == null || getTransactList().isEmpty()) {
//            message = addMessage(message, "\nTransact List : no records.");
//        }
        return message;
    }

    @Override
    public String toString() {
        return "RITransactListRequestDTO{" + "risn=" + risn + ", businessUnit=" + businessUnit + ", transactList=" + transactList + ", userAcceptedWarnings=" + userAcceptedWarnings + ", serialOnly=" + serialOnly + ", deleteMissing=" + deleteMissing + '}';
    }

}
