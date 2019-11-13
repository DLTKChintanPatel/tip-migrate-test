// LINT_TAG 56F682F5AFE2BC8B96AA88B42B0540A9C09AEE2068F5C7CB3704365C95A87752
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
}
