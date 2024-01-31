// LINT_TAG 98FBDEFA6569966A616ED1EA44166B01E7ABBBE7E5DD67A71FD40067425AA8F1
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
