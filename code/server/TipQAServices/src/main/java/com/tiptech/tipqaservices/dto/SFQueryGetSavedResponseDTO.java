// LINT_TAG 8D2D18C63CAEBE97DA0CC0CFB10490168A3013AC401CF3B1CD8D5CB68E75FA70
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSecurityGroupDTO;
import com.tiptech.tipqadatamodel.dto.QSavedQueryDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class SFQueryGetSavedResponseDTO extends BaseDTO {

    private List<QSavedQueryDTO> woList;
    private List<QSavedQueryDTO> tiList;
    List<LoginIdSecurityGroupDTO> securityGroupList;

    public SFQueryGetSavedResponseDTO () {
    }

    public List<QSavedQueryDTO> getWoList () {
        return woList;
    }

    public void setWoList ( List<QSavedQueryDTO> woList ) {
        this.woList = woList;
    }

    public List<QSavedQueryDTO> getTiList () {
        return tiList;
    }

    public void setTiList ( List<QSavedQueryDTO> tiList ) {
        this.tiList = tiList;
    }

    public List<LoginIdSecurityGroupDTO> getSecurityGroupList() {
        return securityGroupList;
    }

    public void setSecurityGroupList(List<LoginIdSecurityGroupDTO> securityGroupList) {
        this.securityGroupList = securityGroupList;
    }
}
