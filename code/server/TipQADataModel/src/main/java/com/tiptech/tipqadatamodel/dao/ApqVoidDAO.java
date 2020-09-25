// LINT_TAG CB7811A09CCE0E158746571C742D56056EE653554968DA58AD556382F383A357
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ApqAging;
import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.dto.ApqVoidDTO;
import com.tiptech.tipqadatamodel.dto.ApqVoidDataRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

import static org.springframework.beans.BeanUtils.copyProperties;

@Repository(value = "ApqVoidDAO")
@Transactional
public class ApqVoidDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(ApqVoidDAO.class);

    public List<ApqVoidDTO> getApqVoidDataList(List<String> businessUnitList, ApqVoidDataRequestDTO req) {
        List<ApqVoidDTO> apqVoidDTOList = new ArrayList<>();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.IN, "apqStatus", req.getApqStatus()));

        if(!StringHelper.isNullorEmpty(req.getApqNumber())){
            if(req.getApqNumber().contains("%") || req.getApqNumber().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "apqnumber", req.getApqNumber()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "apqnumber", req.getApqNumber()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getApqPo())){
            conditions.add(new QueryCondition(ConditionType.EQ, "apqPo", req.getApqPo()));
        }
        if(!StringHelper.isNullorEmpty(req.getApqLn())){
            conditions.add(new QueryCondition(ConditionType.EQ, "apqLn", req.getApqLn()));
        }

        List<ApqRecord> apqDataList = queryList(ApqRecord.class, conditions);

        for(ApqRecord  apq: apqDataList){
            ApqVoidDTO temp = new ApqVoidDTO();
            copyProperties(apq, temp);
            apqVoidDTOList.add(temp);
        }

        return apqVoidDTOList;
    }

    public ApqRecord getUniqueApqRecord(String businessUnit, long apqsn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "apqsn", apqsn));

        ApqRecord apqRecord = querySingle(ApqRecord.class, conditions);

        return apqRecord;
    }

    public List<ApqAging> getApqActionHistoryList(long apqsn, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "apqsn", apqsn));

        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "actionDate"));

        List<ApqAging> actionHistory = queryList(ApqAging.class, conditions, orderConditions);

        return actionHistory;
    }
}
