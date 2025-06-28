// LINT_TAG EAF5499612E9241B4DD7D205DB21DDD285FE32DF9FC1C80C0D746C6506D18B6F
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
