// LINT_TAG 9136CB988B1AC85DCE032AF0B3DEE0FBB3D6AACE96325A00200DEBC81F0BA297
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
public class RiPgrpToComCritDTO {
    
    private long riPgrpToCritPk;
    private String partGroup;
    private String critCode;
    private Long critCodeOrder;
    private String businessUnit;
    private String warehouse;
    private String appliesToCertify;
    private String critDesc;
    private boolean isDeleting;

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public long getRiPgrpToCritPk() {
        return riPgrpToCritPk;
    }

    public void setRiPgrpToCritPk(long riPgrpToCritPk) {
        this.riPgrpToCritPk = riPgrpToCritPk;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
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

    public String getAppliesToCertify() {
        return appliesToCertify;
    }

    public void setAppliesToCertify(String appliesToCertify) {
        this.appliesToCertify = appliesToCertify;
    }

    public String getCritDesc() {
        return critDesc;
    }

    public void setCritDesc(String critDesc) {
        this.critDesc = critDesc;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }
}
