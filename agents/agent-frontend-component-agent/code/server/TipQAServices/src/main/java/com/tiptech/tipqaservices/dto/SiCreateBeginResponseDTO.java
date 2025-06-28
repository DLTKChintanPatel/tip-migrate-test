/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GManufacturer;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class SiCreateBeginResponseDTO extends BaseDTO{
    
    RiSetup riSetup;
    private List<GManufacturer> gManufacturer;

    public List<GManufacturer> getgManufacturer() {
        return gManufacturer;
    }

    public void setgManufacturer(List<GManufacturer> gManufacturer) {
        this.gManufacturer = gManufacturer;
    }
    

    public RiSetup getRiSetup() {
        return riSetup;
    }

    public void setRiSetup(RiSetup riSetup) {
        this.riSetup = riSetup;
    }
    
}
