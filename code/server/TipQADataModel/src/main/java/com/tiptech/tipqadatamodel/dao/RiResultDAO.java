package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiSrcResult;
import com.tiptech.tipqadatamodel.domain.RiSrcResultAudit;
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
    
     public void saveRiResult(RiSrcResult riResult) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            RiSrcResultAudit riResultAudit = new RiSrcResultAudit();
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
     
    public List<RiSrcResult> getRiResultList(String businessUnit, long risn) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiSrcResult.class);
        cr.add(Restrictions.eq("srcsn", risn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        List<RiSrcResult> riResultList = cr.list();
        return riResultList;

    }
    
}
