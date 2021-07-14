// LINT_TAG 22DCDF229AC7CDB54EA92D23E49E329DCDBCC13F97CE032112102FEB28D2B4F2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.domain.ApqType;
import com.tiptech.tipqadatamodel.dto.ApqListEscalationRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

@Repository(value = "ApqEscalationDAO")
@Transactional
public class ApqEscalationDAO extends BaseDAO {

    public List<ApqType> getApqTypeListForBU(List<String> businessUnitList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<ApqType> apqTypeList = queryList(ApqType.class, conditions);

        return apqTypeList;
    }

    public List<ApqRecord> getApqListForEscApq(ApqListEscalationRequestDTO request, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!StringHelper.isNullorEmpty(request.getApqNumber())){
            if(request.getApqNumber().contains("%") || request.getApqNumber().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "apqnumber", request.getApqNumber()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "apqnumber", request.getApqNumber()));
            }
        }
        if ( request.getSelectedAPQStatus() != null && !request.getSelectedAPQStatus().isEmpty() ) {
            conditions.add(new QueryCondition(ConditionType.IN, "apqStatus", request.getSelectedAPQStatus()));
        }
        if ( request.getSelectedAPQType() != null && !request.getSelectedAPQType().isEmpty() ) {
            conditions.add(new QueryCondition(ConditionType.IN, "apqType", request.getSelectedAPQType()));
        }

        if (!isNull(request.getNextEscDate())) {
            conditions.add(new QueryCondition(ConditionType.GE, "nextEscDate", request.getNextEscDate()));
            conditions.add(new QueryCondition(ConditionType.LE, "nextEscDate", dateUtils.addOrSubtractSeconds(dateUtils.endDate(request.getNextEscDate()), -1)));
        }

        List<ApqRecord> apqRecordList = queryList(ApqRecord.class, conditions);

        return apqRecordList;
    }
}
