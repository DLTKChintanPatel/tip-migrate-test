// LINT_TAG FE108AEBF6782890C46FEF327C4F5DE66C086D63B98C24D53580E12C253BE40A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Pankaj
 */
public class GtCommToCritRequestDTO extends BaseRequestDTO{
 
     private String commRefNum;
     private String critCode;
     private String critCodeDesc;
     private Long critCodeOrder;
     private String businessUnit;

     private long gtCommToCritPk;
     private boolean isNew;
     private boolean isDeleting;

    public GtCommToCritRequestDTO() {
    }

    public GtCommToCritRequestDTO(String critCode) {
        this.critCode = critCode;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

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


    public long getGtCommToCritPk() {
        return gtCommToCritPk;
    }

    public void setGtCommToCritPk(long gtCommToCritPk) {
        this.gtCommToCritPk = gtCommToCritPk;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public String getCritCodeDesc() {
        return critCodeDesc;
    }

    public void setCritCodeDesc(String critCodeDesc) {
        this.critCodeDesc = critCodeDesc;
    }
     
     
}
