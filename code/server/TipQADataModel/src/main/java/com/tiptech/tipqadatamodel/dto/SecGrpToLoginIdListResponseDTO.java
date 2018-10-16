// LINT_TAG E4BB7C84811B52751C052393AF01BCA44826234995F530F878DF949A6F2B8ED7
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
