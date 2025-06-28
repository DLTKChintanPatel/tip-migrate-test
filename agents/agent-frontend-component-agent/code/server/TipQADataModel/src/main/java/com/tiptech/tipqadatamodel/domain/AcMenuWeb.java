// LINT_TAG 4D0DA8ED751BE8033EB5A10B53B79722970806A03B9EF29D28055AA07AA4A2A1
package com.tiptech.tipqadatamodel.domain;

public class AcMenuWeb  extends DomainBase {
    
    private long menuId;
    private String moduleType;
    private Long moduleSeq;
    private Long parentMenuId;
    private String menuType;
    private String menuItem;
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
