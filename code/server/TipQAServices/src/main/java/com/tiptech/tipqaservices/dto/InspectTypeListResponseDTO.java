/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class InspectTypeListResponseDTO extends BaseDTO {

    private List<IpType> types;

    public InspectTypeListResponseDTO () {
    }

    public List<IpType> getTypes () {
        return types;
    }

    public void setTypes ( List<IpType> types ) {
        this.types = types;
    }

}
