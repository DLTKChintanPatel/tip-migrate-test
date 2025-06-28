// LINT_TAG 9BCF8500577EF5936E518779ADA3AC3F03F5F5E7BF812B3ADB5C513F923EA62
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
