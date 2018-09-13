/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GDesignAuthority;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author rs
 */
public class DesignAuthorityUpdateResponseDTO extends BaseDTO{
    private GDesignAuthority designRecord;

    public GDesignAuthority getDesignRecord() {
        return designRecord;
    }

    public void setDesignRecord(GDesignAuthority designRecord) {
        this.designRecord = designRecord;
    }
}
