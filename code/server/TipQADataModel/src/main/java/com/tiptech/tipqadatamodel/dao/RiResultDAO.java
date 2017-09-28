package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiResult;
import com.tiptech.tipqadatamodel.domain.RiResultAudit;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Anand
 */
@Repository(value = "RiResultDAO")
@Transactional
public class RiResultDAO extends BaseDAO {
    
     public void saveRiResult(RiResult riResult) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            RiResultAudit riResultAudit = new RiResultAudit();
            BeanUtils.copyProperties(riResult, riResultAudit);
            session.saveOrUpdate(riResult);
            session.save(riResultAudit);
            tx.commit();
            session.close();
            
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
     
    public List<RiResult> getRiResultList(String businessUnit, long risn) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiResult.class);
        cr.add(Restrictions.eq("risn", risn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        List<RiResult> riResultList = cr.list();
        return riResultList;

    }
    
}
