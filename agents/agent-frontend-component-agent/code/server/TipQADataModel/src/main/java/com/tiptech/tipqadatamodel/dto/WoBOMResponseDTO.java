/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SnBomLower;
import java.util.List;

/**
 *
 * @author Anand
 */
public class WoBOMResponseDTO extends BaseDTO{
    
    private List<SnBomLower> snBomLower;

    public List<SnBomLower> getSnBomLower() {
        return snBomLower;
    }

    public void setSnBomLower(List<SnBomLower> snBomLower) {
        this.snBomLower = snBomLower;
    }
    
}
