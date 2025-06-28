/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author SriHarsha
 */
public class GtProgramToLoginRequestListDTO extends BaseRequestDTO{
    private List<GtProgramToLoginRequestDTO> gtProgramToLoginRequest;
    private String programCode;

    

    public List<GtProgramToLoginRequestDTO> getGtProgramToLoginRequest() {
        return gtProgramToLoginRequest;
    }

    public void setGtProgramToLoginRequest(List<GtProgramToLoginRequestDTO> gtProgramToLoginRequest) {
        this.gtProgramToLoginRequest = gtProgramToLoginRequest;
    }
    
    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }
    
    
    
}
