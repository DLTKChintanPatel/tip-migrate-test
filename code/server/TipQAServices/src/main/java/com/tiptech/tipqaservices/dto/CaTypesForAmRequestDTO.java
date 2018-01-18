/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmResult;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class CaTypesForAmRequestDTO {
    private String amType;
    private long amTypeRev;

    public String getAmType() {
        return amType;
    }

    public void setAmType(String amType) {
        this.amType = amType;
    }

    public long getAmTypeRev() {
        return amTypeRev;
    }

    public void setAmTypeRev(long amTypeRev) {
        this.amTypeRev = amTypeRev;
    }
 
}
