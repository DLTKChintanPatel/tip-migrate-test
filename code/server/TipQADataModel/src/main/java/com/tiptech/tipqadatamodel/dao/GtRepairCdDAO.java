// LINT_TAG 7E0A51B5F506F22D10758512E04E8B19EDABA4BA7C9F6C61F5F878A245CDCE15
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.GtRepairCd;
import com.tiptech.tipqadatamodel.dto.GtRepairCdRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author SriHarsha
 */
@Repository(value = "GtRepairCdDAO")
@Transactional
public class GtRepairCdDAO {
    
     @Autowired
    private SessionFactory sessionFactory;

    public List<GtRepairCd> getRepair(List<String> businessUnits, GtRepairCdRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtRepairCd.class);
        if (!StringHelper.isNullorEmpty(req.getRepairCode())) {
            if (req.getRepairCode().contains("%") || req.getRepairCode().contains("_")) {
                cr.add(Restrictions.like("repairCode", req.getRepairCode()));
            } else {
                cr.add(Restrictions.eq("repairCode", req.getRepairCode()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getRepairDesc())) {
            if (req.getRepairDesc().contains("%") || req.getRepairDesc().contains("_")) {
                cr.add(Restrictions.like("repairDesc", req.getRepairDesc()));
            } else {
                cr.add(Restrictions.eq("repairDesc", req.getRepairDesc()));
            }
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));
        
         if(!StringHelper.isNullorEmpty(req.getStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getStatus()));
        }
        
        List<GtRepairCd> list = cr.list();
        return list;

    }

    public GtRepairCd getRepair(String repairCode, String rstatus,List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtRepairCd.class);
        cr.add(Restrictions.eq("repairCode", repairCode));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", rstatus));
        GtRepairCd response = (GtRepairCd) cr.uniqueResult();
        return response;
    }
    
    public GtRepairCd duplicateRepair(String repairCode,List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtRepairCd.class);
        cr.add(Restrictions.eq("repairCode", repairCode));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GtRepairCd response = (GtRepairCd) cr.uniqueResult();
        return response;
    }

    public void saveOrUpdateRepair(GtRepairCd gtRepairCd, Boolean isNewRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                // set RStatus?
                session.save(gtRepairCd);
            } else {
                session.update(gtRepairCd);
            }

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

    public void deleteRepair(GtRepairCd repair) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(repair);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
}
