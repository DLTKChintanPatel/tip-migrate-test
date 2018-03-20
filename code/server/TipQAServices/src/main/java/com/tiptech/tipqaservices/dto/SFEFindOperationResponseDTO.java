/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SFEOperationDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class SFEFindOperationResponseDTO extends BaseDTO {

    private List<SFEOperationDTO> list;

    public SFEFindOperationResponseDTO () {
    }

    public List<SFEOperationDTO> getList () {
        return list;
    }

    public void setList ( List<SFEOperationDTO> list ) {
        this.list = list;
    }

}
