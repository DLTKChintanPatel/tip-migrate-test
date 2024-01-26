// LINT_TAG 6AE53E67412F7361F15CB41B695B720C555AAF39E2D809FFDF35F31211272B18
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class IpCommodityToCommonCritResponseDTO extends BaseDTO{
    private String commRefNum;
    private String critCode;
    private String description;
    private Long critCodeOrder;
    private String operationCode;
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateRevised;
    private String originatingBusinessUnit;
    private String businessUnit;
    private String warehouse;
    private long ipCommToCritPk;

    public IpCommodityToCommonCritResponseDTO() {
    }

    public IpCommodityToCommonCritResponseDTO(String commRefNum, String critCode, String description, Long critCodeOrder, String operationCode, String revisedBy, Date dateRevised, String originatingBusinessUnit, String businessUnit, String warehouse, long ipCommToCritPk) {
        this.commRefNum = commRefNum;
        this.critCode = critCode;
        this.description = description;
        this.critCodeOrder = critCodeOrder;
        this.operationCode = operationCode;
        this.revisedBy = revisedBy;
        this.dateRevised = dateRevised;
        this.originatingBusinessUnit = originatingBusinessUnit;
        this.businessUnit = businessUnit;
        this.warehouse = warehouse;
        this.ipCommToCritPk = ipCommToCritPk;
    }


    
    

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }
    
    

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Long getCritCodeOrder() {
        return critCodeOrder;
    }

    public void setCritCodeOrder(Long critCodeOrder) {
        this.critCodeOrder = critCodeOrder;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getOriginatingBusinessUnit() {
        return originatingBusinessUnit;
    }

    public void setOriginatingBusinessUnit(String originatingBusinessUnit) {
        this.originatingBusinessUnit = originatingBusinessUnit;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public long getIpCommToCritPk() {
        return ipCommToCritPk;
    }

    public void setIpCommToCritPk(long ipCommToCritPk) {
        this.ipCommToCritPk = ipCommToCritPk;
    }
    
    
}
