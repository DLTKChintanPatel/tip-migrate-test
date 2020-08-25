// LINT_TAG B06D66E4C4FD5196BAD533BDEE63D9CBCDC73BCF1FE39D5AF87DF1BFB9C1FC89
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
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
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

    public List<GtTstStation> getGtTstStation(List<String> businessUnits, GtTstStationRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtTstStation.class);

        if (!StringHelper.isNullorEmpty(req.getToolNum())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                cr.add(Restrictions.like("toolNum", req.getToolNum()));
            } else {
                cr.add(Restrictions.eq("toolNum", req.getToolNum()));
            }

            cr.add(Restrictions.in("businessUnit", businessUnits));

        }
        List<GtTstStation> list = cr.list();
        return list;

    }
    
    public GtTstStation getGtTstStation(List<String> businessUnits, String toolNum) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtTstStation.class);
       
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.like("toolNum", toolNum));

    
        GtTstStation gtTstStation = (GtTstStation) cr.uniqueResult();
        return gtTstStation;
    }

    public GtTstStation getGtTstStation(String businessUnit, String toolNum, String subToolNum) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtTstStation.class);

        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("toolNum", toolNum));
        cr.add(Restrictions.eq("subToolNum", subToolNum));


        GtTstStation gtTstStation = (GtTstStation) cr.uniqueResult();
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
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("toolNum", toolNum);
        query.setParameter("subToolNum", subToolNum);
        query.executeUpdate();
        return true;
    }
    
    public GtTestStaionAuditTrailResponseDTO getGtTstStationAuditTrail(String businessUnit, String toolNum) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("SELECT GT_TST_STATION_HST.*, GT_MASTER.TOOL_NUM_DESC FROM GT_TST_STATION_HST LEFT JOIN GT_MASTER on GT_TST_STATION_HST.TOOL_NUM = GT_MASTER.TOOL_NUM and GT_TST_STATION_HST.BUSINESS_UNIT = GT_MASTER.BUSINESS_UNIT WHERE GT_TST_STATION_HST.BUSINESS_UNIT = :businessUnit AND GT_TST_STATION_HST.TOOL_NUM = :toolNum ");
        SQLQuery query = session.createSQLQuery(sb.toString());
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
