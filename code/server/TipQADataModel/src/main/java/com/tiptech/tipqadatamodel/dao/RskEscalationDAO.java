// LINT_TAG 738396681A0C870F7078E81D7FC7E81D13FF505BD3B90CB3FBFAD0C9CA7FDAC8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.domain.RskType;
import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.domain.RskType;
import com.tiptech.tipqadatamodel.dto.RskListEscalationRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

@Repository(value = "RskEscalationDAO")
@Transactional
public class RskEscalationDAO extends BaseDAO {

    public List<RskType> getRskTypeListForBU(List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<RskType> rskTypeList = queryList(RskType.class, conditions);

        return rskTypeList;
    }

    public List<RskRecord> getRskListForEscRsk(RskListEscalationRequestDTO request, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!StringHelper.isNullorEmpty(request.getRskNumber())){
            if(request.getRskNumber().contains("%") || request.getRskNumber().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "rsknumber", request.getRskNumber()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "rsknumber", request.getRskNumber()));
            }
        }
        if ( request.getSelectedRSKStatus() != null && !request.getSelectedRSKStatus().isEmpty() ) {
            conditions.add(new QueryCondition(ConditionType.IN, "rskStatus", request.getSelectedRSKStatus()));
        }
        if ( request.getSelectedRSKType() != null && !request.getSelectedRSKType().isEmpty() ) {
            conditions.add(new QueryCondition(ConditionType.IN, "rskType", request.getSelectedRSKType()));
        }

        if (!isNull(request.getNextEscDate())) {
            conditions.add(new QueryCondition(ConditionType.GE, "nextEscDate", request.getNextEscDate()));
            conditions.add(new QueryCondition(ConditionType.LE, "nextEscDate", dateUtils.addDay(request.getNextEscDate(), 1)));
        }

        List<RskRecord> rskRecordList = queryList(RskRecord.class, conditions);

        return rskRecordList;
    }
}
