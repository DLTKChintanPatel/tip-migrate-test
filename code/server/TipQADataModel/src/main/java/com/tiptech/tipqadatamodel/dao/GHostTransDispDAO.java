// LINT_TAG 4ED0CDC0D63D383F412C6AAF8B03F372879C992B71632FD2ABBEC5EB8B751A4D
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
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
public class GHostTransDispDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public void saveOrUpdateGHostTrans(GHostTransDisp gHostTransDisp, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        try {
            if(isNew) {
                session.save(gHostTransDisp);
            } else {
                session.update(gHostTransDisp);
            }
        } catch (Exception e) {
            e.printStackTrace();
        } finally {

        }
    }
    public void updateGHostTransDisp(GHostTransDisp gHostTransDisp, Session session) throws Exception{
        Transaction tx = session.beginTransaction();
        tx.setTimeout(1000);
        try {
            session.update(gHostTransDisp);
            tx.commit();
        } catch(Exception e) {
            tx.rollback();
            Exception exception = new Exception(e);
            throw exception;
        }
    }
    GHostTransDisp getGHostTransDisp (Session session,long transId, AgentInfoDTO agentInfo) {
        Criteria cr = session.createCriteria (GHostTransDisp.class);
        cr.add(Restrictions.eq("moduleCode","TCM"));
        cr.add(Restrictions.eq("transtat","R"));
        cr.add(Restrictions.eq("transId",transId));
        cr.add(Restrictions.eq("businessUnit",agentInfo.getBusinessUnit()));
        GHostTransDisp gHostTransDisp = (GHostTransDisp) cr.uniqueResult();
        return gHostTransDisp ;
    }
}
