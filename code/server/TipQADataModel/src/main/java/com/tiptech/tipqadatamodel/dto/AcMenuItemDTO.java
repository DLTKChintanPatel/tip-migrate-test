// LINT_TAG FCE3DB52FBBA40BE9F09D84CC37782331E4D0D70604F7D6E33C10882B6FD69BA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;

import java.math.BigDecimal;

public class AcMenuItemDTO {

    private String accessType;
    private long acModuleAccessPk;
    private long menuId;
    private String menuItem;
    private String menuItemDesc;
    private String menuType;
    private String moduleType;
    private Long parentMenuId;
    private String securityGroup;
    private String businessUnit;
    private long acGtsn;
    private long moduleSeq;


    public AcMenuItemDTO() {
    }

    public AcMenuItemDTO(Object row[]) {
        this.accessType = ((String) row[0]);
        BigDecimal bd;
        if (row[1] != null) {
            bd = ((BigDecimal) row[1]);
            this.acModuleAccessPk = (bd.longValue());
        } else {
            this.acModuleAccessPk = (-1);
        }

        bd = ((BigDecimal) row[2]);
        this.menuId = (bd.longValue());
        this.menuItem = ((String) row[3]);
        this.menuItemDesc = (StringHelper.removeSymbolsAndReplaceSpaceWithUnderScore((String) row[4]));
        this.menuType = ((String) row[5]);
        this.moduleType = ((String) row[6]);
        if (row[8] != null) {
            bd = ((BigDecimal) row[7]);
            this.parentMenuId = (bd.longValue());
        }
        this.securityGroup = ((String) row[8]);
        this.businessUnit = ((String) row[9]);
        if (row[10] != null) {
            bd = ((BigDecimal) row[10]);
            this.acGtsn = (bd.longValue());
        } else {
            this.acGtsn = (0);
        }

        bd = ((BigDecimal) row[11]);
        this.moduleSeq = (bd.longValue());
    }


    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getAcGtsn() {
        return acGtsn;
    }

    public void setAcGtsn(long acGtsn) {
        this.acGtsn = acGtsn;
    }

    public long getAcModuleAccessPk() {
        return acModuleAccessPk;
    }

    public void setAcModuleAccessPk(long acModuleAccessPk) {
        this.acModuleAccessPk = acModuleAccessPk;
    }

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public String getAccessType() {
        return accessType;
    }

    public void setAccessType(String accessType) {
        this.accessType = accessType;
    }

    public long getMenuId() {
        return menuId;
    }

    public void setMenuId(long menuId) {
        this.menuId = menuId;
    }

    public String getMenuType() {
        return menuType;
    }

    public void setMenuType(String menuType) {
        this.menuType = menuType;
    }

    public String getMenuItemDesc() {
        return menuItemDesc;
    }

    public void setMenuItemDesc(String menuItemDesc) {
        this.menuItemDesc = menuItemDesc;
    }

    public Long getParentMenuId() {
        return parentMenuId;
    }

    public void setParentMenuId(Long parentMenuId) {
        this.parentMenuId = parentMenuId;
    }

    public String getMenuItem() {
        return menuItem;
    }

    public void setMenuItem(String menuItem) {
        this.menuItem = menuItem;
    }

    public long getModuleSeq() {
        return moduleSeq;
    }

    public void setModuleSeq(long moduleSeq) {
        this.moduleSeq = moduleSeq;
    }

    public String getParentRecordBusinessUnitKey() {
//        return securityGroup + '-' + businessUnit + '-' + '-' + moduleType + '-' + Long.valueOf(acGtsn).toString();
        return securityGroup + '-' + businessUnit + '-' + '-' + moduleType;
    }

    @Override
    public String toString() {
        return "AcMenuItemDTO{" +
                "accessType='" + accessType + '\'' +
                ", acModuleAccessPk=" + acModuleAccessPk +
                ", menuId=" + menuId +
                ", menuItem='" + menuItem + '\'' +
                ", menuItemDesc='" + menuItemDesc + '\'' +
                ", menuType='" + menuType + '\'' +
                ", moduleType='" + moduleType + '\'' +
                ", parentMenuId=" + parentMenuId +
                ", securityGroup='" + securityGroup + '\'' +
                ", businessUnit='" + businessUnit + '\'' +
                ", acGtsn=" + acGtsn +
                ", moduleSeq=" + moduleSeq +
                '}';
    }
    
}
