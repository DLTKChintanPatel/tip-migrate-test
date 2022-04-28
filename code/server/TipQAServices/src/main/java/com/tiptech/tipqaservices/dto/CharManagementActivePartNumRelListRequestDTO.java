// LINT_TAG EF3BE0E30923D265A72D22C53E3AAF3A6E1832DE2975D42E4D0841EC84D78A14
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class CharManagementActivePartNumRelListRequestDTO extends BaseRequestDTO {
    List<Long> gCharManagementPkList;

    public List<Long> getgCharManagementPkList() {
        return gCharManagementPkList;
    }

    public void setgCharManagementPkList(List<Long> gCharManagementPkList) {
        this.gCharManagementPkList = gCharManagementPkList;
    }
}
