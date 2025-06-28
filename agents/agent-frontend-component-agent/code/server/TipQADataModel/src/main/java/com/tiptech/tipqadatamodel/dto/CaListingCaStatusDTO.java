// LINT_TAG F09D97EAC5871C95549DB443F0144399C8C218BC629934C2C7A6C6A7E8F2DF68
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.Correct;
import java.util.List;

/**
 *
 * @author rs
 */
public class CaListingCaStatusDTO {
    private String caStatus;
    private List<Correct> caList;

    public String getCaStatus() {
        return caStatus;
    }

    public void setCaStatus(String caStatus) {
        this.caStatus = caStatus;
    }

    public List<Correct> getCaList() {
        return caList;
    }

    public void setCaList(List<Correct> caList) {
        this.caList = caList;
    }
}
