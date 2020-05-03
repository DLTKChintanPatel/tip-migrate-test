// LINT_TAG 18EF1EC00047D91FAFE8BEAEF311889B8497D83B306193D8FA606057E93A4F41
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RICriteriaRecordDTO;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import java.util.List;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class RIInspectSaveRequestDTO extends RequestDTO {

    private String businessUnit;
    private Long risn;
    private List<RICriteriaRecordDTO> riCriteriaRecords;
    private List<String> userAcceptedWarnings;
    private String inspOrigin;

    public RIInspectSaveRequestDTO() {
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    public List<RICriteriaRecordDTO> getRiCriteriaRecords() {
        return riCriteriaRecords;
    }

    public void setRiCriteriaRecords(List<RICriteriaRecordDTO> riCriteriaRecords) {
        this.riCriteriaRecords = riCriteriaRecords;
    }

    public List<String> getUserAcceptedWarnings() {
        return userAcceptedWarnings;
    }

    public void setUserAcceptedWarnings(List<String> userAcceptedWarnings) {
        this.userAcceptedWarnings = userAcceptedWarnings;
    }

    public String getInspOrigin() {
        return inspOrigin;
    }

    public void setInspOrigin(String inspOrigin) {
        this.inspOrigin = inspOrigin;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(getRisn() == null || getRisn() == 0) {
            message = addMessage(message, "\nRISN : ");
            message.append(getRisn());
        }
        if(getRiCriteriaRecords() == null || getRiCriteriaRecords().isEmpty()) {
            message = addMessage(message, "\nCriteria Record List : no records.");
        }
        return message;
    }
}
