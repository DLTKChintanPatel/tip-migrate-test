// LINT_TAG 63001A970AC5996E5BB290420B18571B168711C159E253C73CE234E240DF352
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "gHostTransDAO")
public class GHostTransDAO {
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
    public void updateGHostTrans(GHostTrans gHostTrans, Session session) throws Exception{
        Transaction tx = session.beginTransaction();
            tx.setTimeout(1000);
        try {
            session.update(gHostTrans);
            tx.commit();
        } catch(Exception e) {
            tx.rollback();
            Exception exception = new Exception(e);
            throw exception;
        }
    }
    
    List <GHostTrans> getGHostTransList (Session session, AgentInfoDTO agentInfo) {
        Criteria cr = session.createCriteria (GHostTrans.class);
        cr.add(Restrictions.eq("moduleCode","TCM"));
        cr.add(Restrictions.eq("transtat","R"));
        cr.add(Restrictions.eq("businessUnit",agentInfo.getBusinessUnit()));
        List <GHostTrans> GHostTransList = cr.list();
        return GHostTransList;
    }


}
