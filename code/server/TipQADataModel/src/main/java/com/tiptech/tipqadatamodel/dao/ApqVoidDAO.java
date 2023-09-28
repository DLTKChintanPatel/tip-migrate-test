// LINT_TAG E1CED110D5F556797EA92C55777D2B2A30FC601C90F716CAB9C41F5A03198FDA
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
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Repository(value = "ApqVoidDAO")
@Transactional
public class ApqVoidDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(ApqVoidDAO.class);

    @Autowired
    private UtilDAO utilDAO;

    public List<ApqVoidDTO> getApqVoidDataList(List<String> businessUnitList, ApqVoidDataRequestDTO req, List<String> apqTypesToView, boolean siteCodeManaged) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT \n");
        sql.append(" 	arc.APQSN, \n");
        sql.append(" 	arc.APQNUMBER, \n");
        sql.append(" 	arc.APQ_TYPE, \n");
        sql.append(" 	arc.APQ_STATUS, \n");
        sql.append(" 	arc.APQ_PN, \n");
        sql.append(" 	arc.APQ_PO, \n");
        sql.append(" 	arc.APQ_SUMMARY, \n");
        sql.append(" 	arc.APQ_WHO_RESP, \n");
        sql.append(" 	arc.WHO_MODIFIED, \n");
        sql.append(" 	arc.BUSINESS_UNIT, \n");
        sql.append("    arc.DATE_MODIFIED, \n");
        sql.append("    arc.TYPE_REV \n");
        sql.append(" FROM \n");
        sql.append(" 	APQ_RECORD arc \n");
        sql.append(" LEFT JOIN APQ_TYPE_HIST ath ON \n");
        sql.append(" 	ath.TYPE = arc.APQ_TYPE \n");
        sql.append(" 	AND ath.TYPE_REV = arc.TYPE_REV \n");
        sql.append(" 	AND ath.BUSINESS_UNIT IN :businessUnitList \n");
        sql.append(" WHERE \n");
        sql.append(" 	arc.BUSINESS_UNIT IN :businessUnitList \n");
        sql.append(" 	AND arc.APQ_STATUS IN :statusList \n");

        if (!StringHelper.isNullorEmpty(req.getApqNumber())) {
            sql.append(" 	AND arc.APQNUMBER LIKE :apqNumber \n");
        }
        if (!StringHelper.isNullorEmpty(req.getApqPo())) {
            sql.append(" 	AND arc.APQ_PO = :apqPo \n");
        }
        if (req.getApqLn() != null) {
            sql.append(" 	AND arc.APQ_LN = :apqLn \n");
        }
        if(!isNull(apqTypesToView) && !apqTypesToView.isEmpty()) {
            sql.append("AND arc.APQ_TYPE IN (:apqTypesToView) \n");
        }

        sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "arc", "APQ_SUPPLIER", "SITE_CODE", siteCodeManaged));

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameterList("statusList", req.getApqStatus());

        if (!StringHelper.isNullorEmpty(req.getApqNumber())) {
            query.setParameter("apqNumber", req.getApqNumber());
        }
        if (!StringHelper.isNullorEmpty(req.getApqPo())) {
            query.setParameter("apqPo", req.getApqPo());
        }
        if (req.getApqLn() != null) {
            query.setParameter("apqLn", req.getApqLn());
        }
        if (!isNull(apqTypesToView) && !apqTypesToView.isEmpty()) {
            query.setParameterList("apqTypesToView", apqTypesToView);
        }

        List<Object[]> apqDataList = query.list();
        List<ApqVoidDTO> apqVoidDTOList = apqDataList.stream().map(x -> new ApqVoidDTO(x)).collect(Collectors.toList());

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
