// LINT_TAG 424ABECBC6C9529D1939B2CD65C493B78F9913CDDC5B8FED4603DFE14F2E238F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class RiClauseToCommonCrit {
    private long riClauseToCritPk;
    private String clauseCode;
    private String critCode;
    private Long critCodeOrder;
    private String businessUnit;
    private String critDesc;
    private String warehouse;
    private String appliesToCertify;
    private boolean isDeleting;

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

    public String getAppliesToCertify() {
        return appliesToCertify;
    }

    public void setAppliesToCertify(String appliesToCertify) {
        this.appliesToCertify = appliesToCertify;
    }

    public long getRiClauseToCritPk() {
        return riClauseToCritPk;
    }

    public void setRiClauseToCritPk(long riClauseToCritPk) {
        this.riClauseToCritPk = riClauseToCritPk;
    }

    public String getClauseCode() {
        return clauseCode;
    }

    public void setClauseCode(String clauseCode) {
        this.clauseCode = clauseCode;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public Long getCritCodeOrder() {
        return critCodeOrder;
    }

    public void setCritCodeOrder(Long critCodeOrder) {
        this.critCodeOrder = critCodeOrder;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getCritDesc() {
        return critDesc;
    }

    public void setCritDesc(String critDesc) {
        this.critDesc = critDesc;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }
}
