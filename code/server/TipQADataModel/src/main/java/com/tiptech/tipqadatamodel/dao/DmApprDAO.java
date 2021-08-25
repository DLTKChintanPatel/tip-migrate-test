// LINT_TAG F8FE0A1650F24D63B11C03D2CE43360774EC02D7D9F0DF45EC0BFF511F3D6214
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import static com.tiptech.tipqadatamodel.dao.UtilDAO.logger;
import com.tiptech.tipqadatamodel.domain.DmAppr;
import com.tiptech.tipqadatamodel.domain.DmCatToAprovals;
import com.tiptech.tipqadatamodel.domain.DmTypeToAprovals;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Pankaj
 */
@Repository(value="DmApprDAO")
@Transactional
public class DmApprDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
    
    public List<DmAppr> getDmAppr(List<String> businessUnits, long dmsn){
       
       Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(DmAppr.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("dmsn", dmsn));
        cr.addOrder(Order.desc("dmApprPk"));
//        cr.addOrder(Order.asc("docRev"));
//        cr.addOrder(Order.asc("presp"));
//        cr.addOrder(Order.asc("asmntOrder"));
       List<DmAppr> list = cr.list();
        return list;
   }
    
    public DmAppr getDmAppr(long dmsn, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(DmAppr.class);
        cr.add(Restrictions.eq("dmsn", dmsn));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        //cr.add(Restrictions.eq("RStatus", "A"));
        DmAppr response = (DmAppr) cr.uniqueResult();
        return response;
    }
    
    public DmAppr getDmAppr(long dmsn, String presp, String docRev, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(DmAppr.class);
        cr.add(Restrictions.eq("dmsn", dmsn));
        cr.add(Restrictions.eq("presp", presp));
        cr.add(Restrictions.eq("docRev", docRev));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        //cr.add(Restrictions.eq("RStatus", "A"));
        DmAppr response = (DmAppr) cr.uniqueResult();
        return response;
    }
    
    public DmAppr saveOrUpdateAppr(DmAppr dmAppr) throws Throwable {

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            Criteria cr = session.createCriteria(DmAppr.class);
            cr.add(Restrictions.eq("dmsn", dmAppr.getDmsn()));
            cr.add(Restrictions.eq("businessUnit", dmAppr.getBusinessUnit()));
            cr.add(Restrictions.eq("presp", dmAppr.getPresp()));
            DmAppr result = (DmAppr)cr.uniqueResult();
            if(result != null) {
                session.flush();
                session.clear();
                dmAppr.setDmApprPk(result.getDmApprPk());
            }
            session.saveOrUpdate(dmAppr);
            tx.commit();
        } catch (Throwable e) {
            if (tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return dmAppr;
    }
    
     public Boolean deleteDmAppr(long dmsn,String presp,String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM DM_APPR \n"
                + "WHERE   DMSN =:DMSN AND  PRESP = :PRESP AND BUSINESS_UNIT=:BUSINESSUNIT");
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("DMSN", dmsn);
        query.setParameter("PRESP", presp);
        query.setParameter("BUSINESSUNIT", businessUnit);
        query.executeUpdate();
        return true;
    }
     
    public List<DmTypeToAprovals> getDmApprToType(List<String> businessUnits, String dmTypeCode){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(DmTypeToAprovals.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("dmTypeCode", dmTypeCode));
        List<DmTypeToAprovals> list = cr.list();
        return list;
   }
    
    public List<DmCatToAprovals> getDmApprToCat(List<String> businessUnits, List<String> dmCategory){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(DmCatToAprovals.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.in("dmCategory", dmCategory));
        List<DmCatToAprovals> list = cr.list();
        return list;
   }
}
