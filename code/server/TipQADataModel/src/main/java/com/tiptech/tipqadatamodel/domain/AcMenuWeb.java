// LINT_TAG 4D0DA8ED751BE8033EB5A10B53B79722970806A03B9EF29D28055AA07AA4A2A1
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "AC_MENU_WEB")
public class AcMenuWeb  extends DomainBase {
    
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "MENU_ID")
    private long menuId;
    @Column(name = "MODULE_TYPE", nullable = false, length = 4)
    private String moduleType;
    @Column(name = "MODULE_SEQ")
    private Long moduleSeq;
    @Column(name = "PARENT_MENU_ID")
    private Long parentMenuId;
    @Column(name = "MENU_TYPE", length = 1)
    private String menuType;
    @Column(name = "MENU_ITEM", length = 32)
    private String menuItem;
    @Column(name = "MENU_ITEM_DESC", length = 60)
    private String menuItemDesc;
    
    public AcMenuWeb() {
    }

    public long getMenuId() {
        return menuId;
    }

    public void setMenuId(long menuId) {
        this.menuId = menuId;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public Long getModuleSeq() {
        return moduleSeq;
    }

    public void setModuleSeq(Long moduleSeq) {
        this.moduleSeq = moduleSeq;
    }

    public Long getParentMenuId() {
        return parentMenuId;
    }

    public void setParentMenuId(Long parentMenuId) {
        this.parentMenuId = parentMenuId;
    }

    public String getMenuType() {
        return menuType;
    }

    public void setMenuType(String menuType) {
        this.menuType = menuType;
    }

    public String getMenuItem() {
        return menuItem;
    }

    public void setMenuItem(String menuItem) {
        this.menuItem = menuItem;
    }

    public String getMenuItemDesc() {
        return menuItemDesc;
    }

    public void setMenuItemDesc(String menuItemDesc) {
        this.menuItemDesc = menuItemDesc;
    }

}