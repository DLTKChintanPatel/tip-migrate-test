// LINT_TAG 75C3EEEC4911D42D71C6376CA5C85FE8A0668707DB08391342270C883508F98A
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
