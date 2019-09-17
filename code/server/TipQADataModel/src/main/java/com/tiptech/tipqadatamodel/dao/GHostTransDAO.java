// LINT_TAG E56236DC5F93BA689407E5CBC1397690DC3B8214FC939D262B18C64EC3048938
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

@Repository(value = "gHostTransDAO")
public class GHostTransDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public void saveOrUpdateGHostTrans(GHostTrans gHostTrans, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        try {
            if(isNew) {
                session.save(gHostTrans);
            } else {
                session.update(gHostTrans);
            }
        } catch (Exception e) {
            e.printStackTrace();
        } finally {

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
