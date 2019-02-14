// LINT_TAG FF9F4067D4099B8E931250058952814C69FF3845CBC23E50BF448154CBD2BD6B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

public class DmCategoryDeleteOrReactivateRequestDTO extends BaseRequestDTO{

    private long dmCategoryPk;

    public long getDmCategoryPk() {
        return dmCategoryPk;
    }

    public void setDmCategoryPk(long dmCategoryPk) {
        this.dmCategoryPk = dmCategoryPk;
    }
}
