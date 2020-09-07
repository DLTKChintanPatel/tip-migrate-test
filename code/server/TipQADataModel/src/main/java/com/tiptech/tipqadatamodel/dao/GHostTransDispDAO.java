// LINT_TAG AADACBC528FAD782ACF17B163DFA1A1A157CAC41ECEE161BFAE86050535D16CE
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Order;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.List;

@Repository(value = "gHostTransDispDAO")
@Transactional
public class GHostTransDispDAO extends BaseDAO{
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
    GHostTransDisp getGHostTransDisp (Session session,long gHostTransPk, AgentInfoDTO agentInfo) {
        Criteria cr = session.createCriteria (GHostTransDisp.class);
        cr.add(Restrictions.eq("moduleCode","TCM"));
        cr.add(Restrictions.eq("transtat","R"));
        cr.add(Restrictions.eq("gHostTransPk",gHostTransPk));
        cr.add(Restrictions.eq("businessUnit",agentInfo.getBusinessUnit()));
        GHostTransDisp gHostTransDisp = (GHostTransDisp) cr.uniqueResult();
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
}
