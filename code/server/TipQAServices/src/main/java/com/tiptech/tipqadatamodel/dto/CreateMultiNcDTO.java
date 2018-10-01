// LINT_TAG 620490A53BF099E63F689B5C0E102BEA712270D1AA877BD3DC2D03BF3252CB41
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqaservices.dto.NonconformanceDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class CreateMultiNcDTO extends BaseDTO {

    private List<NonconformanceDTO> ncList;

    public CreateMultiNcDTO() {
    }

    public List<NonconformanceDTO> getNcList() {
        return ncList;
    }

    public void setNcList(List<NonconformanceDTO> ncList) {
        this.ncList = ncList;
    }

}
