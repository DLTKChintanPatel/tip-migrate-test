// LINT_TAG 8A738B9B848FCE7675A6EC8780E9D0708D4688E0BC1176C047BC9DA16EA8663F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SnParamsHistListResponseDTO extends BaseDTO{
    private List<SnSetupDTO> snSetupList;

    public List<SnSetupDTO> getSnSetupList() {
        return snSetupList;
    }

    public void setSnSetupList(List<SnSetupDTO> snSetupList) {
        this.snSetupList = snSetupList;
    }
    
    
}
