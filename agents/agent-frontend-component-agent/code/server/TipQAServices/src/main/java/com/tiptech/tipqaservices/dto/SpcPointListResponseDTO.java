// LINT_TAG C1F4034511C65313BF0A3ADA43FED495D9CE375C970BC00BD7EB6AE342B7FE12
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.SpcPointDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class SpcPointListResponseDTO extends BaseDTO {
    private List<SpcPointDTO> spcPointList;

    public List<SpcPointDTO> getSpcPointList() {
        return spcPointList;
    }

    public void setSpcPointList(List<SpcPointDTO> spcPointList) {
        this.spcPointList = spcPointList;
    }
}
