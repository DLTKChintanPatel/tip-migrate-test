/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class IPWorkOrderSerialListResponseDTO extends BaseDTO {

    private List<String> serialList;

    public IPWorkOrderSerialListResponseDTO () {
    }

    public List<String> getSerialList () {
        return serialList;
    }

    public void setSerialList ( List<String> serialList ) {
        this.serialList = serialList;
    }

}
