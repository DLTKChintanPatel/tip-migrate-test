// LINT_TAG 2502FEBF749E95F2A2E7A127FED16B993617E30643675BF763E0E3DDA23FF453
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Repository(value = "gHostTransDAO")
public class GHostTransDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;

    @Transactional
    public void saveOrUpdateGHostTrans(GHostTrans gHostTrans, boolean isNew) {
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(isNew) {
                if (gHostTrans.getTransId() == 0) {
                    ZNextId nextId = getNext("G_HOST_TRANS", gHostTrans.getBusinessUnit(), "TRANS_ID");
                    gHostTrans.setTransId(nextId.getNextId());
                }
                session.save(gHostTrans);
            } else {
                session.update(gHostTrans);
            }
            tx.commit();
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }
    public void updateGHostTrans(GHostTrans gHostTrans) throws Exception{
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(1000);
        try {
            session.update(gHostTrans);
            tx.commit();
        } catch(Exception e) {
            tx.rollback();
            Exception exception = new Exception(e);
            throw exception;
        } finally {
            session.close();
        }
    }

    List <GHostTrans> getGHostTransList (Session session, AgentInfoDTO agentInfo) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "moduleCode","TCM"));
        conditions.add(new QueryCondition(ConditionType.EQ, "transtat","R"));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit",agentInfo.getBusinessUnit()));
        List <GHostTrans> GHostTransList = queryList(GHostTrans.class, conditions, session);
        return GHostTransList;
    }

    @Transactional
    public List<GHostTrans> getGHostTransListForManufacturingOutbound(String businessUnit, String hostOrganization, List<String> moduleCodeList) {
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT * \n");
        sql.append("FROM G_HOST_TRANS \n");
        sql.append("WHERE \n");
        sql.append("    MODULE_CODE in :moduleCodeList \n");
        sql.append("    AND OP_CONTROL_MANUFACTURING = 'T' \n");
        sql.append("    AND BUSINESS_UNIT = :businessUnit \n");
        sql.append("    AND TRANSTAT = 'R' \n");
        sql.append("    AND HOST_ORGANIZATION in :hostOrganization \n");
        sql.append("ORDER BY TRANS_ID \n");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString(), GHostTrans.class);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("hostOrganization", Arrays.asList(hostOrganization.split(";")));
        query.setParameterList("moduleCodeList", moduleCodeList);
        List<GHostTrans> response = query.list();
        for(GHostTrans status: response) {
            session.detach(status);
        }
        return response;
    }

    @Transactional
    public List<GHostTrans> getGHostTransListForOperationOutbound(String businessUnit, String hostOrganization) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT * \n");
        sql.append(" FROM \n");
        sql.append(" 	G_HOST_TRANS \n");
        sql.append(" WHERE \n");
        sql.append(" 	MODULE_CODE IN ( 'IP','SN' ) \n");
        sql.append(" 	AND OP_CONTROL_INSPECTION = 'T' \n");
        sql.append(" 	AND BUSINESS_UNIT = :businessUnit \n");
        sql.append(" 	AND TRANSTAT = 'R' AND HOST_ORGANIZATION IN :hostOrganization AND (QTY_ACCEPTED > 0 or QTY_SCRAP > 0) \n");
        sql.append(" ORDER BY \n");
        sql.append(" 	TRANS_ID \n");
        List<String> hostOrganizationList = new ArrayList<>();
        if (hostOrganization != null) {
            hostOrganizationList = Arrays.asList(hostOrganization.split(";"));
        }
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString(), GHostTrans.class);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("hostOrganization", hostOrganizationList);
        List<GHostTrans> response = query.list();
        for (GHostTrans status: response) {
            session.detach(status);
        }
        return response;
    }

    @Transactional
    public List <GHostTrans> getGHostTransListForReceiver (AgentInfoDTO agentInfo, String hostOrganization) {
        Session session = sessionFactory.getCurrentSession();
        List<String> hostOrganizationList = new ArrayList<>();
        if(hostOrganization != null) {
            hostOrganizationList = Arrays.asList(hostOrganization.split(";"));
        }
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GHostTrans> criteria = builder.createQuery(GHostTrans.class);
        Root<GHostTrans> root = criteria.from(GHostTrans.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("moduleCode"), "RI"));
        predicates.add(builder.equal(root.get("transtat"), "R"));
        predicates.add(builder.equal(root.get("businessUnit"), agentInfo.getBusinessUnit()));
        predicates.add(builder.in(root.get("hostOrganization")).value(hostOrganizationList));
        criteria.select(root)
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(builder.asc(root.get("transId")));
        List <GHostTrans> GHostTransList = session.createQuery(criteria).list();
        if(GHostTransList != null) {
            for(GHostTrans hostTrans: GHostTransList) {
                session.detach(hostTrans);
            }
        }
        return GHostTransList;
    }

    @Transactional
    public GHostTrans getLatestPendingHostTransForReceiver(long risn, String businessUnit) {
        GHostTrans response = null;
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GHostTrans> criteria = builder.createQuery(GHostTrans.class);
        Root<GHostTrans> root = criteria.from(GHostTrans.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("moduleCode"), "RI"));
        predicates.add(builder.equal(root.get("businessUnit"),businessUnit));
        predicates.add(builder.equal(root.get("inspId"),risn));
        predicates.add(builder.equal(root.get("transtat"), "R"));
        criteria.select(root)
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(builder.desc(root.get("dateModified")));
        List <GHostTrans> gHostTransList = session.createQuery(criteria).list();
        if(gHostTransList != null && !gHostTransList.isEmpty()) {
            response = gHostTransList.get(0);
            session.detach(response);
        }
        return response;
    }

    @Transactional
    public List<GHostTrans> getGHostTransRecords(List<String> moduleCodeList, String transStat, String businessUnit) throws Exception {
        List<GHostTrans> gHostTrans = new ArrayList<>();
        if(moduleCodeList.isEmpty()) {
            return gHostTrans;
        }
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GHostTrans> criteria = builder.createQuery(GHostTrans.class);
        Root<GHostTrans> root = criteria.from(GHostTrans.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"),businessUnit));
        predicates.add(builder.in(root.get("moduleCode")).value(moduleCodeList));
        predicates.add(builder.equal(root.get("transtat"), transStat));
        criteria.select(root)
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(builder.desc(root.get("dateModified")));
        gHostTrans = session.createQuery(criteria).list();
        return gHostTrans;
    }

    @Transactional
    public List<GHostTrans> getGHostTransRecordsForDeltekOutboundTcm(List<String> moduleCodeList, String transStat,
                                                                  String businessUnit, String hostOrganization)  {
        List<GHostTrans> gHostTrans = new ArrayList<>();
        if(moduleCodeList.isEmpty()) {
            return gHostTrans;
        }
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GHostTrans> criteria = builder.createQuery(GHostTrans.class);
        Root<GHostTrans> root = criteria.from(GHostTrans.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"),businessUnit));
        predicates.add(builder.in(root.get("moduleCode")).value(moduleCodeList));
        predicates.add(builder.equal(root.get("transtat"), transStat));
        predicates.add(builder.equal(root.get("hostOrganization"), hostOrganization));
        criteria.select(root)
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(builder.asc(root.get("GHostTransPk")));
        gHostTrans = session.createQuery(criteria).list();
        return gHostTrans;
    }
    
    @Transactional
    public List<GHostTrans> getExistingGHostTransRecordsForD365OperationOutbound(String qaOrderNumber, String businessUnit, String moduleCode) throws Exception {
        List<GHostTrans> gHostTrans = new ArrayList<>();
    
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GHostTrans> criteria = builder.createQuery(GHostTrans.class);
        Root<GHostTrans> root = criteria.from(GHostTrans.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("qaOrderNumber"), qaOrderNumber));
        predicates.add(builder.equal(root.get("businessUnit"),businessUnit));
        predicates.add(builder.equal(root.get("moduleCode"), moduleCode));
        predicates.add(builder.isNotNull(root.get("hostInspId")));
        criteria.select(root)
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(builder.desc(root.get("transId")));
        gHostTrans = session.createQuery(criteria).list();
        return gHostTrans;
    }

}
