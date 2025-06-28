/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author avmin
 */
public class MenuItemDTO implements java.io.Serializable {

    private String accessType;
    private String menuItem;
    private String moduleType;
    private Long parentMenuId;

    public MenuItemDTO() {
    }

    public String getAccessType() {
        return accessType;
    }

    public void setAccessType(String accessType) {
        this.accessType = accessType;
    }

    public String getMenuItem() {
        return menuItem;
    }

    public void setMenuItem(String menuItem) {
        this.menuItem = menuItem;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public Long getParentMenuId() {
        return parentMenuId;
    }

    public void setParentMenuId(Long parentMenuId) {
        this.parentMenuId = parentMenuId;
    }

    @Override
    public String toString() {
        return "MenuItemDTO{" + "accessType=" + accessType + ", menuItem=" + menuItem + ", moduleType=" + moduleType + ", parentMenuId=" + parentMenuId + '}';
    }


}
