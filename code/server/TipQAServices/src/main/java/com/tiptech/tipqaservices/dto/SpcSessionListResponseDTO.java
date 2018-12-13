// LINT_TAG 61D968184B295989A32E81F4ABBB5D9415AA93AB04E378F0F1EDCF78E77D5C19
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SpcSession;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class SpcSessionListResponseDTO extends BaseDTO {
    private List<SpcSession> spcSessionList;

    public List<SpcSession> getSpcSessionList() {
        return spcSessionList;
    }

    public void setSpcSessionList(List<SpcSession> spcSessionList) {
        this.spcSessionList = spcSessionList;
    }
}
