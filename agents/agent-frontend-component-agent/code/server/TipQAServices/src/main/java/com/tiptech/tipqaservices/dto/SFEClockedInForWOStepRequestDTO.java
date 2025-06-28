// LINT_TAG C3115B3F49E9F83AFC1574032BB68830997B67072311279661EE871C1060FFD5
/*
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

import java.util.List;
import java.util.stream.Collectors;

/**
 *
 * @author Paul
 */
public class SFEClockedInForWOStepRequestDTO extends RequestDTO {
    
    private String businessUnit;
    private String operationCode;
    private String loginId;
    private String allowViewAllWorkOrderTime;
    private List<SFEClockOnWOStepOrderStepOrderSub> workOrderStepOrderStepOrderSubList;
    
    public SFEClockedInForWOStepRequestDTO() {}

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOperationCode() {
        return operationCode;
    }
    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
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

    public List<SFEClockOnWOStepOrderStepOrderSub> getWorkOrderStepOrderStepOrderSubList() {
        return workOrderStepOrderStepOrderSubList;
    }

    public void setWorkOrderStepOrderStepOrderSubList(List<SFEClockOnWOStepOrderStepOrderSub> workOrderStepOrderStepOrderSubList) {
        this.workOrderStepOrderStepOrderSubList = workOrderStepOrderStepOrderSubList;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        List<String> workOrderList = workOrderStepOrderStepOrderSubList.stream()
                .map(SFEClockOnWOStepOrderStepOrderSub:: getWorkOrder)
                    .collect(Collectors.toList());

        if( (workOrderList == null || workOrderList.isEmpty()) ) {
            message = addMessage(message, "\nWork Order : ");
            message.append(String.join(",", workOrderList));
        }
        if(StringUtils.isEmpty(getLoginId())) {
            message = addMessage(message, "\nLogin Id : ");
            message.append(getLoginId());
        }
        return message;
    }
}
