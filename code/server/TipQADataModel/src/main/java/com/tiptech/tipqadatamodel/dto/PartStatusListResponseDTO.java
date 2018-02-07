/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SrSetup;
import com.tiptech.tipqadatamodel.dto.PartStatusResponseDTO;
import java.util.List;
/**
 *
 * @author jmc
 */
public class PartStatusListResponseDTO {
 
    private List<PartStatusResponseDTO> partStatusResponseDTO;
    private String businessUnit;
    private String message;

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public PartStatusListResponseDTO() {
    }

    public List<PartStatusResponseDTO> getPartStatusResponseDTO() {
        return partStatusResponseDTO;
    }

    public void setPartStatusResponseDTO(List<PartStatusResponseDTO> partStatusResponseDTO) {
        this.partStatusResponseDTO = partStatusResponseDTO;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    
}
