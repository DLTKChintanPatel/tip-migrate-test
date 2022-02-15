// LINT_TAG 72764291774D8371F6025EC4643FE03FCF4840A15C3CD079852D52C3E70D9345
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.GDesignAuthority;

/**
 *
 * @author rs
 */
public class DesignAuthorityUpdateRequestDTO extends BaseRequestDTO{
    private GDesignAuthority designRecord;
    private boolean isNew;
    @JsonProperty("isReacivating")
    private boolean isReacivating;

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

    public boolean isReacivating() {
        return isReacivating;
    }

    public void setReacivating(boolean reacivating) {
        isReacivating = reacivating;
    }
}
