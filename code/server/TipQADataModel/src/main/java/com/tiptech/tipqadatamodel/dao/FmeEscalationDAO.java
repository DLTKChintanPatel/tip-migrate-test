// LINT_TAG 8DDDEA5C8738069A876CDF5452E723C8CC5E45F197D7C279181001B51698F214
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.FmeRecord;
import com.tiptech.tipqadatamodel.domain.FmeType;
import com.tiptech.tipqadatamodel.dto.FmeListEscalationRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

@Repository(value = "FmeEscalationDAO")
@Transactional
public class FmeEscalationDAO extends BaseDAO {

    public List<FmeType> getFmeTypeListForBU(List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<FmeType> fmeTypeList = queryList(FmeType.class, conditions);

        return fmeTypeList;
    }

    public List<FmeRecord> getFmeListForEscFme(FmeListEscalationRequestDTO request, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!StringHelper.isNullorEmpty(request.getFmeNumber())){
            if(request.getFmeNumber().contains("%") || request.getFmeNumber().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "fmenumber", request.getFmeNumber()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "fmenumber", request.getFmeNumber()));
            }
        }
        if ( request.getSelectedFMEStatus() != null && !request.getSelectedFMEStatus().isEmpty() ) {
            conditions.add(new QueryCondition(ConditionType.IN, "fmeStatus", request.getSelectedFMEStatus()));
        }
        if ( request.getSelectedFMEType() != null && !request.getSelectedFMEType().isEmpty() ) {
            conditions.add(new QueryCondition(ConditionType.IN, "fmeType", request.getSelectedFMEType()));
        }

        if (!isNull(request.getNextEscDate())) {
            conditions.add(new QueryCondition(ConditionType.GE, "nextEscDate", request.getNextEscDate()));
            conditions.add(new QueryCondition(ConditionType.LE, "nextEscDate", dateUtils.addDay(request.getNextEscDate(), 1)));
        }

        List<FmeRecord> fmeRecordList = queryList(FmeRecord.class, conditions);

        return fmeRecordList;
    }
}
