// LINT_TAG 7547A2124685DC9BC1021125D7D81618732AD9D65E5FDC5DD7774EA6D930A8F1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class SecGrpToLoginIdListResponseDTO extends BaseDTO{
    private List<SecGroupLoginRelDTO> loginIdList;

    public List<SecGroupLoginRelDTO> getLoginIdList() {
        return loginIdList;
    }

    public void setLoginIdList(List<SecGroupLoginRelDTO> loginIdList) {
        this.loginIdList = loginIdList;
    }
}
