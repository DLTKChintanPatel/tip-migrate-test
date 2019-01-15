// LINT_TAG D8359937DC1FD1862CA0D532FB5620D06E2852C261526DDBA5ED330F4C8D2300
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChSerialEvaluation;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class ChSerialEvaluationListResponseDTO extends BaseDTO{

    List<ChSerialEvaluation> chSerialEvaluationList;

    public List<ChSerialEvaluation> getChSerialEvaluationList() {
        return chSerialEvaluationList;
    }

    public void setChSerialEvaluationList(List<ChSerialEvaluation> chSerialEvaluationList) {
        this.chSerialEvaluationList = chSerialEvaluationList;
    }
   
}
