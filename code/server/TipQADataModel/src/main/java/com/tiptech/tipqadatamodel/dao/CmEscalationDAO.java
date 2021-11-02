// LINT_TAG 3D955E742A5D6D76600C7E2C0A14CF8B7380316D80B7DDED2F7C343591908119
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.domain.CmType;
import com.tiptech.tipqadatamodel.dto.CmListEscalationRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

@Repository(value = "CmEscalationDAO")
@Transactional
public class CmEscalationDAO extends BaseDAO {

    public List<CmType> getCmTypeListForBU(List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<CmType> cmTypeList = queryList(CmType.class, conditions);

        return cmTypeList;
    }

    public List<CmRecord> getCmListForEscCm(CmListEscalationRequestDTO request, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!StringHelper.isNullorEmpty(request.getCmNumber())){
            if(request.getCmNumber().contains("%") || request.getCmNumber().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "cmnumber", request.getCmNumber()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "cmnumber", request.getCmNumber()));
            }
        }
        if ( request.getSelectedCMStatus() != null && !request.getSelectedCMStatus().isEmpty() ) {
            conditions.add(new QueryCondition(ConditionType.IN, "cmStatus", request.getSelectedCMStatus()));
        }
        if ( request.getSelectedCMType() != null && !request.getSelectedCMType().isEmpty() ) {
            conditions.add(new QueryCondition(ConditionType.IN, "cmType", request.getSelectedCMType()));
        }

        if (!isNull(request.getNextEscDate())) {
            conditions.add(new QueryCondition(ConditionType.GE, "nextEscDate", request.getNextEscDate()));
            conditions.add(new QueryCondition(ConditionType.LE, "nextEscDate", dateUtils.addOrSubtractSeconds(dateUtils.endDate(request.getNextEscDate()), -1)));
        }

        List<CmRecord> cmRecordList = queryList(CmRecord.class, conditions);

        return cmRecordList;
    }
}
