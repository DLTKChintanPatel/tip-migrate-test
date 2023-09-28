// LINT_TAG F8E5654137CF7FB5E4E034C1079BC5E8545D90434B2DC750AC2F1910C645AE2E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.FmeAging;
import com.tiptech.tipqadatamodel.domain.FmeRecord;
import com.tiptech.tipqadatamodel.dto.FmeVoidDTO;
import com.tiptech.tipqadatamodel.dto.FmeVoidDataRequestDTO;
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

@Repository(value = "FmeVoidDAO")
@Transactional
public class FmeVoidDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(FmeVoidDAO.class);

    public List<FmeVoidDTO> getFmeVoidDataList(List<String> businessUnitList, FmeVoidDataRequestDTO req, List<String> fmeTypesToView, boolean activeBySiteCode) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT DISTINCT \n");
        sql.append(" 	arc.FMESN, \n");
        sql.append(" 	arc.FMENUMBER, \n");
        sql.append(" 	arc.FME_TYPE, \n");
        sql.append(" 	arc.FME_STATUS, \n");
        sql.append(" 	arc.FME_PN, \n");
        sql.append(" 	arc.FME_PO, \n");
        sql.append(" 	arc.FME_SUMMARY, \n");
        sql.append(" 	arc.FME_WHO_RESP, \n");
        sql.append(" 	arc.WHO_MODIFIED, \n");
        sql.append(" 	arc.BUSINESS_UNIT, \n");
        sql.append("    arc.DATE_MODIFIED \n");
        sql.append(" FROM \n");
        sql.append(" 	FME_RECORD arc \n");
        sql.append(" LEFT JOIN FME_TYPE_HIST ath ON \n");
        sql.append(" 	ath.TYPE = arc.FME_TYPE \n");
        sql.append(" 	AND ath.TYPE_REV = arc.TYPE_REV \n");
        sql.append(" WHERE \n");
        sql.append(" 	arc.BUSINESS_UNIT IN :businessUnitList \n");
        sql.append(" 	AND arc.FME_STATUS IN :statusList \n");

        if (!StringHelper.isNullorEmpty(req.getFmeNumber())) {
            sql.append(" 	AND arc.FMENUMBER LIKE :fmeNumber \n");
        }
        if (!StringHelper.isNullorEmpty(req.getFmePn())) {
            sql.append("    AND arc.FME_PN LIKE :fmePn \n");
        }
        if (!StringHelper.isNullorEmpty(req.getFmePo())) {
            sql.append(" 	AND arc.FME_PO LIKE :fmePo \n");
        }
        if (req.getFmeLn() != null) {
            sql.append(" 	AND arc.FME_LN = :fmeLn \n");
        }

        sql.append(" 	AND ((arc.FME_STATUS = 'NEW' AND ath.ALW_VD_FROM_NEW = 'T') \n");
        sql.append(" 	OR (arc.FME_STATUS   = 'WP'  AND ath.ALW_VD_FROM_WP  = 'T') \n");
        sql.append(" 	OR (arc.FME_STATUS   = 'WA'  AND ath.ALW_VD_FROM_WA  = 'T') \n");
        sql.append(" 	OR (arc.FME_STATUS   = 'WCL' AND ath.ALW_VD_FROM_WCL = 'T') \n");
        sql.append(" 	OR (arc.FME_STATUS   = 'CLS' AND ath.ALW_VD_FROM_CLS = 'T')) \n");
        if (!isNull(fmeTypesToView) && !fmeTypesToView.isEmpty()) {
            sql.append(" AND arc.FME_TYPE IN (:fmeTypesToView)");
        }

        sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap() , "arc", "FME_SUPPLIER", "SITE_CODE", activeBySiteCode));
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameterList("statusList", req.getFmeStatus());

        if (!StringHelper.isNullorEmpty(req.getFmeNumber())) {
            query.setParameter("fmeNumber", req.getFmeNumber());
        }
        if (!StringHelper.isNullorEmpty(req.getFmePn())) {
            query.setParameter("fmePn", req.getFmePn());
        }
        if (!StringHelper.isNullorEmpty(req.getFmePo())) {
            query.setParameter("fmePo", req.getFmePo());
        }
        if (req.getFmeLn() != null) {
            query.setParameter("fmeLn", req.getFmeLn());
        }
        if (!isNull(fmeTypesToView) && !fmeTypesToView.isEmpty()) {
            query.setParameterList("fmeTypesToView", fmeTypesToView);
        }

        List<Object[]> fmeDataList = query.list();
        List<FmeVoidDTO> fmeVoidDTOList = fmeDataList.stream().map(x -> new FmeVoidDTO(x)).collect(Collectors.toList());

        return fmeVoidDTOList;
    }

    public FmeRecord getUniqueFmeRecord(String businessUnit, long fmesn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "fmesn", fmesn));

        FmeRecord fmeRecord = querySingle(FmeRecord.class, conditions);

        return fmeRecord;
    }

    public List<FmeAging> getFmeActionHistoryList(long fmesn, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "fmesn", fmesn));

        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "actionDate"));

        List<FmeAging> actionHistory = queryList(FmeAging.class, conditions, orderConditions);

        return actionHistory;
    }
}
