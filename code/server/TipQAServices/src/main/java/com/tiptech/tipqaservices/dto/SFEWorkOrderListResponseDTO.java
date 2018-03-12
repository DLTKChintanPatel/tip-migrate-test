/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SFEWorkOrderDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class SFEWorkOrderListResponseDTO extends BaseDTO {

    private List<SFEWorkOrderDTO> list;

    public SFEWorkOrderListResponseDTO () {
    }

    public List<SFEWorkOrderDTO> getList () {
        return list;
    }

    public void setList ( List<SFEWorkOrderDTO> list ) {
        this.list = list;
    }

}
