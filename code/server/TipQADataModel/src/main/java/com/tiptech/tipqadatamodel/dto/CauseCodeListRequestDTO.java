/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCauseCodes;

/**
 *
 * @author rs
 */
public class CauseCodeListRequestDTO extends BaseRequestDTO{
    private GCauseCodes causeCodeQuery;

    public GCauseCodes getCauseCodeQuery() {
        return causeCodeQuery;
    }

    public void setCauseCodeQuery(GCauseCodes causeCodeQuery) {
        this.causeCodeQuery = causeCodeQuery;
    }
}
