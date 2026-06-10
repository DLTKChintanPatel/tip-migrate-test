// LINT_TAG 8066BE3F8A3261245AF3854346BF0D4365A3C71B30F4FD8077C6F4EA44D3F2AB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtTstStation;
import com.tiptech.tipqadatamodel.domain.GtTstStationHst;
import com.tiptech.tipqadatamodel.dto.GtTestStaionAuditTrailObj;
import com.tiptech.tipqadatamodel.dto.GtTestStaionAuditTrailResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtTstStationRequestDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author SriHarsha
 */
@Repository("GtTstStationDAO")
@Transactional
public class GtTstStationDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<GtTstStation> getGtTstStation(List<String> buList, GtTstStationRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        if (!StringHelper.isNullorEmpty(req.getToolNum())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toolNum", req.getToolNum()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", req.getToolNum()));
            }

            conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));

        }
        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "gtTstStationPk"));
        List<GtTstStation> list = queryList(GtTstStation.class, conditions, orderConditions, session);
        return list;

    }

    public GtTstStation getGtTstStation(String businessUnit, String toolNum, String subToolNum) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", toolNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "subToolNum", subToolNum));


        GtTstStation gtTstStation =  querySingle(session, GtTstStation.class, conditions);
        return gtTstStation;
    }


    public void saveOrUpdateGtTstStation(GtTstStation gtTstStation, boolean isNewRecord) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);

            if (isNewRecord) {
                session.save(gtTstStation);
            } else {
                 session.update(gtTstStation);
            }
            String[] excluded = {"gtTstStationHstPk"};
            GtTstStationHst gtTstStationHst = new GtTstStationHst();
            PropertyHelper.copyProperties(gtTstStation, gtTstStationHst);
            session.save(gtTstStationHst);

            transaction.commit();
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            session.close();
            throw e;
        }
    }

    public Boolean deleteGtTstStation(String businessUnit, String toolNum, String subToolNum) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM GT_TST_STATION WHERE BUSINESS_UNIT = :businessUnit AND TOOL_NUM = :toolNum AND SUB_TOOL_NUM = :subToolNum");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("toolNum", toolNum);
        query.setParameter("subToolNum", subToolNum);
        query.executeUpdate();
        return true;
    }

    public GtTestStaionAuditTrailResponseDTO getGtTstStationAuditTrail(String businessUnit, String toolNum) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append(" SELECT \n" +
                  " GT_TST_STATION_HST.TOOL_NUM, GT_TST_STATION_HST.SUB_TOOL_NUM, GT_TST_STATION_HST.WHO_MODIFIED, GT_TST_STATION_HST.DATE_MODIFIED, \n" +
                  " GT_TST_STATION_HST.REASON_MODIFIED, GT_TST_STATION_HST.BUSINESS_UNIT, GT_TST_STATION_HST.GT_TST_STATION_HST_PK, \n" +
                " GT_MASTER.TOOL_NUM_DESC \n" +
                " FROM GT_TST_STATION_HST \n" +
                " LEFT JOIN GT_MASTER on GT_TST_STATION_HST.SUB_TOOL_NUM = GT_MASTER.TOOL_NUM and GT_TST_STATION_HST.BUSINESS_UNIT = GT_MASTER.BUSINESS_UNIT \n" +
                " WHERE GT_TST_STATION_HST.BUSINESS_UNIT = :businessUnit AND GT_TST_STATION_HST.TOOL_NUM = :toolNum ");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("toolNum", toolNum);
        List<Object[]> listResult =  query.list();
        List<GtTestStaionAuditTrailObj> result =  new ArrayList();
        GtTestStaionAuditTrailResponseDTO auditTrail = new GtTestStaionAuditTrailResponseDTO();
        for(Object[] item : listResult){
            GtTestStaionAuditTrailObj element = new GtTestStaionAuditTrailObj(item);
            result.add(element);
        }
        auditTrail.setTestStationAuditTrailList(result);
        return auditTrail;
    }

    public boolean alreadyExistInTstStation(String businessUnit, String toolNum, String subToolNum) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "subToolNum", subToolNum));
        conditions.add(new QueryCondition(ConditionType.NOT_IN, "toolNum", toolNum));

        List<GtTstStation> gtTstStationList = queryList(GtTstStation.class, conditions);

        return gtTstStationList.size() > 0;
    }

}
