// LINT_TAG A225A6B36860D345734CD26475266C7CD79946A02A4542B8E876714E4729FB9C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import static com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO.logger;
import com.tiptech.tipqadatamodel.domain.GDepartments;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.commons.lang.StringUtils;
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
 * @author Ryali
 */

@Repository(value = "GDepartmentsDAO")
@Transactional
public class GDepartmentsDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    
    public boolean saveGDepartments(GDepartments gDepartments, boolean isNew) throws Throwable {
        Transaction tx = null;
        try(Session session = sessionFactory.openSession()) {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(isNew) {
                session.persist(gDepartments);
            } else {
                session.update(gDepartments);
            }
            tx.commit();
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        }
        return true;
    }
    
    
    
    public GDepartments getGDepartments(List<String> businessUnitList, long deptPk, String rstatus) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDepartments.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if (StringUtils.isNotEmpty(rstatus)) {
            cr.add(Restrictions.eq("RStatus", rstatus));
        }
        cr.add(Restrictions.eq("GDepartmentsPk", deptPk));
        GDepartments gDepartmentsRecord = (GDepartments) cr.uniqueResult();
        if(isNull(gDepartmentsRecord)){
            return null;
        }
        return gDepartmentsRecord;
    }
    
     public List<GDepartments> getGDepartmentsList() {

        List<GDepartments> gDepartmentsList = null;
        try {
            Session session = sessionFactory.getCurrentSession();
           gDepartmentsList = session.createQuery("from GDepartments").list();
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        return gDepartmentsList;
    }
     
      public List<GDepartments> deleteGDepartments(long gDepartmentsPk) throws Exception{
        Transaction tx = null;
        List<GDepartments> gDepartmentsList = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            GDepartments gDepartments = session.load(GDepartments.class, gDepartmentsPk);
            session.delete(gDepartments);
            tx.commit();
            gDepartmentsList = getGDepartmentsList();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return gDepartmentsList;
    }
    
}
