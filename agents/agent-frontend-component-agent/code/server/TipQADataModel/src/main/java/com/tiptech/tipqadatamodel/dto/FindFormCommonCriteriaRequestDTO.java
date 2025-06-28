// LINT_TAG EB8B3A150D0D002E569990DFBC09A7E40681A00C3EFDAC225763100F27C2C83C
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
public class FindFormCommonCriteriaRequestDTO extends BaseRequestDTO{
    private String critCode;
    private String critDesc;

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public String getCritDesc() {
        return critDesc;
    }

    public void setCritDesc(String critDesc) {
        this.critDesc = critDesc;
    }
}
