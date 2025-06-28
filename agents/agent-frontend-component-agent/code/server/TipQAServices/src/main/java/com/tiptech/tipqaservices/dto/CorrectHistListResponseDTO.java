// LINT_TAG 840AE01ED9C8B5C53388C8125ADD9C5E814DCF59810CE584630E98B2E90CC1EA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CorrectHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class CorrectHistListResponseDTO extends BaseDTO {
    private List<CorrectHist> correctHistList;

    public List<CorrectHist> getCorrectHistList() {
        return correctHistList;
    }

    public void setCorrectHistList(List<CorrectHist> correctHistList) {
        this.correctHistList = correctHistList;
    }
}


