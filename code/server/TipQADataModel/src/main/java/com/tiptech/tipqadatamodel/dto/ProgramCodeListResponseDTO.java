/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GProgramCode;
import java.util.List;

/**
 *
 * @author rs
 */
public class ProgramCodeListResponseDTO extends BaseDTO{
    private List<GProgramCode> programCodes;

    public List<GProgramCode> getProgramCodes() {
        return programCodes;
    }

    public void setProgramCodes(List<GProgramCode> programCodes) {
        this.programCodes = programCodes;
    }

}
