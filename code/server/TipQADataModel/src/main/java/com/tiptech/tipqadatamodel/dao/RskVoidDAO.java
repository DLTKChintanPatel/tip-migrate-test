// LINT_TAG D9AC5CB8C202D3E68D329C657557DC540800414A80A93F8ABABC033D0816B228
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RskAging;
import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.dto.RskVoidDTO;
import com.tiptech.tipqadatamodel.dto.RskVoidDataRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Repository(value = "RskVoidDAO")
@Transactional
public class RskVoidDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(RskVoidDAO.class);

    public List<RskVoidDTO> getRskVoidDataList(String businessUnit, RskVoidDataRequestDTO req, List<String> rskTypesToView, boolean activeBySiteCode) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT \n");
        sql.append(" 	arc.RSKSN, \n");
        sql.append(" 	arc.RSKNUMBER, \n");
        sql.append(" 	arc.RSK_TYPE, \n");
        sql.append(" 	arc.RSK_STATUS, \n");
        sql.append(" 	arc.RSK_PN, \n");
        sql.append(" 	arc.RSK_PO, \n");
        sql.append(" 	arc.RSK_SUMMARY, \n");
        sql.append(" 	arc.RSK_WHO_RESP, \n");
        sql.append(" 	arc.WHO_MODIFIED, \n");
        sql.append(" 	arc.BUSINESS_UNIT, \n");
        sql.append("    arc.DATE_MODIFIED \n");
        sql.append(" FROM \n");
        sql.append(" 	RSK_RECORD arc \n");
        sql.append(" LEFT JOIN RSK_TYPE_HIST ath ON \n");
        sql.append(" 	ath.TYPE = arc.RSK_TYPE \n");
        sql.append(" 	AND ath.TYPE_REV = arc.TYPE_REV \n");
        sql.append(" 	AND ath.BUSINESS_UNIT = arc.BUSINESS_UNIT \n");
        sql.append(" WHERE \n");
        sql.append(" 	arc.BUSINESS_UNIT = :businessUnit \n");
        sql.append(" 	AND arc.RSK_STATUS IN :statusList \n");

        if (!StringHelper.isNullorEmpty(req.getRskNumber())) {
            sql.append(" 	AND arc.RSKNUMBER LIKE :rskNumber \n");
        }
        if (!StringHelper.isNullorEmpty(req.getRskPo())) {
            sql.append(" 	AND arc.RSK_PO = :rskPo \n");
        }
        if (req.getRskLn() != null) {
            sql.append(" 	AND arc.RSK_LN = :rskLn \n");
        }

        if (!StringHelper.isNullorEmpty(req.getPartNumber())) {
            if (req.getPartNumber().contains("%") || req.getPartNumber().contains("_")) {
                sql.append(" AND arc.RSK_PN LIKE :partNumber \n");
            } else {
                sql.append(" AND arc.RSK_PN = :partNumber \n");
            }
        }

        sql.append(" 	AND ((arc.RSK_STATUS = 'NEW' AND ath.ALW_VD_FROM_NEW = 'T') \n");
        sql.append(" 	OR (arc.RSK_STATUS   = 'WP'  AND ath.ALW_VD_FROM_WP  = 'T') \n");
        sql.append(" 	OR (arc.RSK_STATUS   = 'WA'  AND ath.ALW_VD_FROM_WA  = 'T') \n");
        sql.append(" 	OR (arc.RSK_STATUS   = 'WCL' AND ath.ALW_VD_FROM_WCL = 'T') \n");
        sql.append(" 	OR (arc.RSK_STATUS   = 'CLS' AND ath.ALW_VD_FROM_CLS = 'T')) \n");
        if (!isNull(rskTypesToView) && !rskTypesToView.isEmpty()) {
            sql.append(" AND arc.RSK_TYPE IN (:rskTypesToView)");
        }

        sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "arc", "RSK_SUPPLIER", "SITE_CODE", activeBySiteCode));


        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("statusList", req.getRskStatus());

        if (!StringHelper.isNullorEmpty(req.getRskNumber())) {
            query.setParameter("rskNumber", req.getRskNumber());
        }
        if (!StringHelper.isNullorEmpty(req.getRskPo())) {
            query.setParameter("rskPo", req.getRskPo());
        }
        if (req.getRskLn() != null) {
            query.setParameter("rskLn", req.getRskLn());
        }

        if (!StringHelper.isNullorEmpty(req.getPartNumber())) {
            query.setParameter("partNumber", req.getPartNumber());
        }
        if (!isNull(rskTypesToView) && !rskTypesToView.isEmpty()) {
            query.setParameterList("rskTypesToView", rskTypesToView);
        }

        List<Object[]> rskDataList = query.list();
        List<RskVoidDTO> rskVoidDTOList = rskDataList.stream().map(x -> new RskVoidDTO(x)).collect(Collectors.toList());

        return rskVoidDTOList;
    }

    public RskRecord getUniqueRskRecord(String businessUnit, long rsksn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rsksn", rsksn));

        RskRecord rskRecord = querySingle(RskRecord.class, conditions);

        return rskRecord;
    }

    public List<RskAging> getRskActionHistoryList(long rsksn, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "rsksn", rsksn));

        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "actionDate"));

        List<RskAging> actionHistory = queryList(RskAging.class, conditions, orderConditions);

        return actionHistory;
    }
}
