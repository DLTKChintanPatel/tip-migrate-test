// LINT_TAG DE745136402BA6DBC1A5BE943300AC4F6E04F43ABF7F9C13F34B295B52F6EE8B
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.ZNextId;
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
        Criteria cr = session.createCriteria (GHostTrans.class);
        cr.add(Restrictions.eq("moduleCode","TCM"));
        cr.add(Restrictions.eq("transtat","R"));
        cr.add(Restrictions.eq("businessUnit",agentInfo.getBusinessUnit()));
        List <GHostTrans> GHostTransList = cr.list();
        return GHostTransList;
    }


}
