// LINT_TAG 489F7D813C5656B65EC735154E3F547D36402127EBF587DBDA4E9416A56ED0F9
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
