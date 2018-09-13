// LINT_TAG E9F52863CEC6A6D512F8361C1C739B46C1C99F24F5E2C1F6B8C4D95CA29AD119
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GDesignAuthority;

/**
 *
 * @author rs
 */
public class DesignAuthorityUpdateRequestDTO extends BaseRequestDTO{
    private GDesignAuthority designRecord;
    private boolean isNew;

    public GDesignAuthority getDesignRecord() {
        return designRecord;
    }

    public void setDesignRecord(GDesignAuthority designRecord) {
        this.designRecord = designRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
