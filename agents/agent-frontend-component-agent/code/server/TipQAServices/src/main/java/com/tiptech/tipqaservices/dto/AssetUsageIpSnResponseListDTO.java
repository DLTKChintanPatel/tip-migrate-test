/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;
import java.util.Map;

/**
 *
 * @author mob
 */
public class AssetUsageIpSnResponseListDTO extends BaseDTO {
    
    private List<AssetUsageIpSnResponseDTO> usageIpSNs;
    private Map<Long, AssetUsageIpCriteriaResponseListDTO> criteria;
    private String businessUnit;
    private String operationCode;
    private Long stepOrderSub;
    private String loginId;

    public List<AssetUsageIpSnResponseDTO> getUsageIpSNs() {
        return usageIpSNs;
    }

    public void setUsageIpSNs(List<AssetUsageIpSnResponseDTO> usageIpSNs) {
        this.usageIpSNs = usageIpSNs;
    }

    public Map<Long, AssetUsageIpCriteriaResponseListDTO> getCriteria() {
        return criteria;
    }

    public void setCriteria(Map<Long, AssetUsageIpCriteriaResponseListDTO> criteria) {
        this.criteria = criteria;
    }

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
    
    
}
