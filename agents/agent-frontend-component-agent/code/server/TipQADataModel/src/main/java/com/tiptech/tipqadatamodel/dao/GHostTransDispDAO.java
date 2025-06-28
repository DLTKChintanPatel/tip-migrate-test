// LINT_TAG 5D5072D568204925AAF8D0258981EC60100D94189FFCE67657CDF2DBBB1F944D
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Order;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

@Repository(value = "gHostTransDispDAO")
@Transactional
public class GHostTransDispDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(GHostTransDispDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    public void saveOrUpdateGHostTrans(GHostTransDisp gHostTransDisp, boolean isNew) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        try {
            if(isNew) {
                if (gHostTransDisp.getTransId() == 0) {
                    ZNextId nextId = getNext("G_HOST_TRANS_DISP", gHostTransDisp.getBusinessUnit(), "TRANS_ID");
                    gHostTransDisp.setTransId(nextId.getNextId());
                }
                session.save(gHostTransDisp);
            } else {
                session.update(gHostTransDisp);
            }
            tx.commit();
        } catch (Exception e) {
            tx.rollback();
            throw e;
        } finally {
            session.close();
        }
    }
    public void updateGHostTransDisp(GHostTransDisp gHostTransDisp) throws Exception{
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(1000);
        try {
            session.update(gHostTransDisp);
            tx.commit();
        } catch(Exception e) {
            tx.rollback();
            Exception exception = new Exception(e);
            throw exception;
        } finally {
            session.close();
        }
    }

    public GHostTransDisp getGHostTransDisp (long gHostTransPk, AgentInfoDTO agentInfo) {
        Session session = sessionFactory.getCurrentSession();
        return getGHostTransDisp(session, gHostTransPk, agentInfo);
    }

    public GHostTransDisp getGHostTransDisp (Session session,long gHostTransPk, AgentInfoDTO agentInfo) {
        GHostTrans gHostTrans = new GHostTrans();
        gHostTrans.setGHostTransPk(gHostTransPk);

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "moduleCode","TCM"));
        conditions.add(new QueryCondition(ConditionType.EQ, "transtat","R"));
        conditions.add(new QueryCondition(ConditionType.EQ, "gHostTrans",gHostTrans));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit",agentInfo.getBusinessUnit()));
        GHostTransDisp gHostTransDisp = querySingle(session, GHostTransDisp.class, conditions);
        return gHostTransDisp ;
    }

    public static void sortHostTransDispForDeltek(List<GHostTransDisp> hostTransDispList) {
        hostTransDispList.sort((GHostTransDisp a, GHostTransDisp b) -> a.getGHostTransDispPk() < b.getGHostTransDispPk() ? -1: 1);
    }

    public List<GHostTransDisp> getGHostTransDispListForReceiver (String qaOrderNumber, Long hostInspId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GHostTransDisp> criteria = builder.createQuery(GHostTransDisp.class);
        Root<GHostTransDisp> root = criteria.from(GHostTransDisp.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("qaOrderNumber"), qaOrderNumber));
        predicates.add(builder.equal(root.get("transtat"), "R"));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("hostInspId"), hostInspId));
        List<Order> orderList = new ArrayList();
        orderList.add(builder.asc(root.get("lotCode")));
        orderList.add(builder.asc(root.get("serialNum")));
        orderList.add(builder.asc(root.get("transId")));
        criteria.select(root)
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(orderList);
        List <GHostTransDisp> GHostTransDispList = session.createQuery(criteria).list();
        if(GHostTransDispList != null) {
            for(GHostTransDisp hostTransDisp: GHostTransDispList) {
                session.detach(hostTransDisp);
            }
        }
        return GHostTransDispList;
    }

    public List<GHostTransDisp> getGHostTransDispByGHostTrans(GHostTrans gHostTrans) throws Exception {
        List<GHostTransDisp> gHostTransDisp = new ArrayList<>();
        Session session = null;
        try {
            session = sessionFactory.openSession();
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT G_HOST_TRANS_DISP.* FROM G_HOST_TRANS_DISP ");
            sql.append(" WHERE BUSINESS_UNIT = :businessUnit");
            sql.append(" AND QA_ORDER_NUMBER = :qaOrderNumber");
            if (!StringHelper.isNullorEmpty(gHostTrans.getHostOrderNumber())) {
                sql.append(" AND HOST_ORDER_NUMBER = :hostOrderNumber");
            }
            sql.append(" AND TRANSTAT = :transStat ");
            if ((gHostTrans.getQtyAccepted() != null && gHostTrans.getQtyAccepted().compareTo(BigDecimal.ZERO) != 0) ||
                    (gHostTrans.getQtyRejected() != null && gHostTrans.getQtyRejected().compareTo(BigDecimal.ZERO) != 0) ||
                    (gHostTrans.getQtyScrap() != null && gHostTrans.getQtyScrap().compareTo(BigDecimal.ZERO) != 0) ||
                    (gHostTrans.getQtyMrb() != null && gHostTrans.getQtyMrb().compareTo(BigDecimal.ZERO) != 0) ||
                    (gHostTrans.getQtyDestroyed() != null && gHostTrans.getQtyDestroyed().compareTo(BigDecimal.ZERO) != 0)) {
                sql.append(" AND DISPOSITION = :disposition ");
            }
            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            sqlQuery.setParameter("businessUnit", gHostTrans.getBusinessUnit());
            sqlQuery.setParameter("qaOrderNumber", gHostTrans.getQaOrderNumber());
            if (!StringHelper.isNullorEmpty(gHostTrans.getHostOrderNumber())) {
                sqlQuery.setParameter("hostOrderNumber", gHostTrans.getHostOrderNumber());
            }
            sqlQuery.setParameter("transStat", "R");
            if (gHostTrans.getQtyAccepted() != null && gHostTrans.getQtyAccepted().compareTo(BigDecimal.ZERO) != 0) {
                sqlQuery.setParameter("disposition", "A");
            }
            if (gHostTrans.getQtyRejected() != null && gHostTrans.getQtyRejected().compareTo(BigDecimal.ZERO) != 0) {
                sqlQuery.setParameter("disposition", "R");
            }
            if (gHostTrans.getQtyScrap() != null && gHostTrans.getQtyScrap().compareTo(BigDecimal.ZERO) != 0) {
                sqlQuery.setParameter("disposition", "S");
            }
            if (gHostTrans.getQtyMrb() != null && gHostTrans.getQtyMrb().compareTo(BigDecimal.ZERO) != 0) {
                sqlQuery.setParameter("disposition", "N");
            }
            if (gHostTrans.getQtyDestroyed() != null && gHostTrans.getQtyDestroyed().compareTo(BigDecimal.ZERO) != 0) {
                sqlQuery.setParameter("disposition", "D");
            }
            sqlQuery.addEntity(GHostTransDisp.class);
            gHostTransDisp = (List<GHostTransDisp>) sqlQuery.list();
        } catch (Exception ex) {
            logger.error("GHostTransDispDAO.getGHostTransDispByGHostTrans Exception ", ex);
            throw ex;
        } finally {
            if(session != null) {
                session.close();
            }
        }

        return gHostTransDisp;
    }

    public Long getHostInspIdForD365(GHostTrans gHostTrans, String moduleType) throws Exception {
        Long hostInspId = null;
        Session session = null;
        try {
            session = sessionFactory.openSession();
            StringBuilder sql = new StringBuilder(1024);
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                sql.append("SELECT \n");
            }else{
                sql.append("SELECT TOP 1 \n");
            }
            sql.append(" HOST_INSP_ID FROM G_HOST_TRANS ");
            sql.append(" WHERE BUSINESS_UNIT = :businessUnit");
            sql.append(" AND QA_ORDER_NUMBER = :qaOrderNumber");
            sql.append(" AND HOST_INSP_ID is not null and HOST_INSP_ID > 0 ");
            if(!StringHelper.isNullorEmpty(moduleType)) {
                sql.append(" AND MODULE_CODE = :moduleType");
            }
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                sql.append(" AND ROWNUM = 1 \n");
            }
            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
            sqlQuery.setParameter("businessUnit", gHostTrans.getBusinessUnit());
            sqlQuery.setParameter("qaOrderNumber", gHostTrans.getQaOrderNumber());
            if(!StringHelper.isNullorEmpty(moduleType)) {
                sqlQuery.setParameter("moduleType", moduleType);
            }
            BigDecimal inspId = (BigDecimal) sqlQuery.uniqueResult();
            hostInspId = !isNull(inspId) ? inspId.longValue(): null;
        } catch (Exception ex) {
            logger.error("GHostTransDispDAO.getHostInspIdForD365 Exception ", ex);
            throw ex;
        } finally {
            if(session != null) {
                session.close();
            }
        }

        return hostInspId;
    }
}
