// LINT_TAG E6A07649933C08FA3F895840A79D318C20BEB10B4AD138FBCC2E66E0AD8F49E0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCaCode;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author tab
 */
public class CaCodeListResponseDTO extends BaseDTO{
    List<GCaCode> caCodeList;

    public List<GCaCode> getCaCodeList() {
        return caCodeList;
    }

    public void setCaCodeList(List<GCaCode> caCodeList) {
        this.caCodeList = caCodeList;
    }
}
