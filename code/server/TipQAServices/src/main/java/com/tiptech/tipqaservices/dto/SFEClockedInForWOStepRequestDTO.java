// LINT_TAG 3965636C728C7F24918E2EC04745CBADA0F0D48BE5033EE810AF91300C05EE84
/*
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class SFEClockedInForWOStepRequestDTO extends RequestDTO {
    
    private String businessUnit;
    private String workOrder;
    private String operationCode;
    private long stepOrder;
    private Long stepOrderSub;
    private String loginId;
    private String allowViewAllWorkOrderTime;
    
    public SFEClockedInForWOStepRequestDTO() {}

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }
    
    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getAllowViewAllWorkOrderTime() {
        return allowViewAllWorkOrderTime;
    }

    public void setAllowViewAllWorkOrderTime(String allowViewAllWorkOrderTime) {
        this.allowViewAllWorkOrderTime = allowViewAllWorkOrderTime;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(StringUtils.isEmpty(getWorkOrder())) {
            message = addMessage(message, "\nWork Order : ");
            message.append(getWorkOrder());
        }
        if(StringUtils.isEmpty(getLoginId())) {
            message = addMessage(message, "\nLogin Id : ");
            message.append(getLoginId());
        }
        return message;
    }
}
