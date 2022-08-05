// LINT_TAG 42079FFF397EC09EE88008DF32843BE328F52F55B4161FB42AF1AF8398C50FF8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Pankaj
 */
public class GtCommToCritResponseDTO extends BaseDTO {
    
    private String commRefNum;
     private String critCode;
     private Long critCodeOrder;
     private String businessUnit;
     private String critCodeDesc;

    private long gtCommToCritPk;

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public void setCritCodeOrder(Long critCodeOrder) {
        this.critCodeOrder = critCodeOrder;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public String getCritCode() {
        return critCode;
    }

    public Long getCritCodeOrder() {
        return critCodeOrder;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public String getCritCodeDesc() {
        return critCodeDesc;
    }

    public void setCritCodeDesc(String critCodeDesc) {
        this.critCodeDesc = critCodeDesc;
    }

    public long getGtCommToCritPk() {
        return gtCommToCritPk;
    }

    public void setGtCommToCritPk(long gtCommToCritPk) {
        this.gtCommToCritPk = gtCommToCritPk;
    }
}
