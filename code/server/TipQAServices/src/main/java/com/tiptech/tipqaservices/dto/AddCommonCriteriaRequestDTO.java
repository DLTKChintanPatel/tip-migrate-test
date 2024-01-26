// LINT_TAG 5131BC2D4547F86B17DE3AD6CF0F4A360583A5D23D1FB31F89F37E0DA44DDA9C
/*
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import java.util.List;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class AddCommonCriteriaRequestDTO extends RequestDTO {

    private long ipsn;
    private String businessUnit;
    private String critCode;
    private List<SerialNumberSaveDTO> serialNumbers;

    public AddCommonCriteriaRequestDTO() {
    }

    public long getIpsn() {
        return ipsn;
    }

    public void setIpsn(long ipsn) {
        this.ipsn = ipsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public List<SerialNumberSaveDTO> getSerialNumbers() {
        return serialNumbers;
    }

    public void setSerialNumbers(List<SerialNumberSaveDTO> serialNumbers) {
        this.serialNumbers = serialNumbers;
    }
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(getIpsn() < 1) {
            message = addMessage(message, "\nIPSN : ");
            message.append(getIpsn());
        }
        if(StringUtils.isEmpty(getCritCode())) {
            message = addMessage(message, "\nCrit Code : ");
            message.append(getCritCode());
        }
        return message;
    }

}
