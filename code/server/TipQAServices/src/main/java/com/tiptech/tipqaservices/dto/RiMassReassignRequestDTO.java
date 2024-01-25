// LINT_TAG ACA6399E7A0E3B4DE0C3F392C1B2B6C703153D9F36692CD105AB4122FAADF411
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ReceivingInspectionRecordDTO;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

import java.util.List;

public class RiMassReassignRequestDTO extends RequestDTO {

    private String loginid;
    private String businessUnit;
    private List<ReceivingInspectionRecordDTO> riRecordDtoList;

    public RiMassReassignRequestDTO() {
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<ReceivingInspectionRecordDTO> getRiRecordDtoList() {
        return riRecordDtoList;
    }

    public void setRiRecordDtoList(List<ReceivingInspectionRecordDTO> riRecordDtoList) {
        this.riRecordDtoList = riRecordDtoList;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if (StringUtils.isEmpty(businessUnit)) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(businessUnit);
        }
        if (StringUtils.isEmpty(loginid)) {
            message = addMessage(message, "\nLogin ID : ");
            message.append(loginid);
        }
        if (riRecordDtoList == null || riRecordDtoList.isEmpty()) {
            message = addMessage(message, "\nRecord List : contains no records");
        }
        return message;
    }
}
