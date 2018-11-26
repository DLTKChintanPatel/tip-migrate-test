// LINT_TAG E08E0A3846CECF74F6366ED8FF6A96BFE937588EAF8D756EDC674833CB1F81AE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class RISetupVersionRequestDTO extends RequestDTO {
    
    private String businessUnit;
    private long risetupSn;
    
    public RISetupVersionRequestDTO() {
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public long getRisetupSn() {
        return risetupSn;
    }
    
    public void setRisetupSn(long risetupSn) {
        this.risetupSn = risetupSn;
    }
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(businessUnit)) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(businessUnit);
        }
        if(risetupSn == 0) {
            message = addMessage(message, "\nRiSetup SN : ");
            message.append(Long.toString(risetupSn));
        }
        return message;
    }
    
}
