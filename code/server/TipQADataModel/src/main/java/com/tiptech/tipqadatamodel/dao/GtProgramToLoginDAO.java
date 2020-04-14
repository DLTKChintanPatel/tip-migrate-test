// LINT_TAG C413769D1E860F9474B7A8B5AA30661A2DB5A7FED3B2D84E05FF921789668673
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtProgramToLogin;
import com.tiptech.tipqadatamodel.dto.GtProgramToLoginRequestDTO;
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
@Repository(value = "GtProgramToLoginDAO")
@Transactional
public class GtProgramToLoginDAO extends BaseDAO {

    @Autowired

    private SessionFactory sessionFactory;

    public List<GtProgramToLogin> getProgramToLogin(List<String> businessUnits, GtProgramToLoginRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtProgramToLogin.class);

        if (!StringHelper.isNullorEmpty(req.getProgramCode())) {
            if (req.getProgramCode().contains("%") || req.getProgramCode().contains("_")) {
                cr.add(Restrictions.like("programCode", req.getProgramCode()));
            } else {
                cr.add(Restrictions.eq("programCode", req.getProgramCode()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getLoginid())) {
            if (req.getLoginid().contains("%") || req.getLoginid().contains("_")) {
                cr.add(Restrictions.like("loginid", req.getLoginid()));
            } else {
                cr.add(Restrictions.eq("loginid", req.getLoginid()));
            }
        }

//        if (!StringHelper.isNullorEmpty(req.getOrigBusinessUnit())) {
//            if (req.getLoginid().contains("%") || req.getLoginid().contains("_")) {
//                cr.add(Restrictions.like("origBusinessUnit", req.getOrigBusinessUnit()));
//            } else {
//                cr.add(Restrictions.eq("origBusinessUnit", req.getOrigBusinessUnit()));
//            }
//        }

//        cr.add(Restrictions.in("origBusinessUnit", businessUnits));
        cr.add(Restrictions.eq("businessUnit", req.getBusinessUnit()));

        /*if(!StringHelper.isNullorEmpty(req.getStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getStatus()));
        }*/
        List<GtProgramToLogin> list = cr.list();
        return list;

    }

    public GtProgramToLogin getProgramToLogin(String programCode, String loginid, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        /*StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT GT_PROGRAM_TO_LOGIN.PROGRAM_CODE,");
        sql.append(" GT_PROGRAM_TO_LOGIN.LOGINID, ");
        sql.append(" GT_PROGRAM_TO_LOGIN.BUSINESS_UNIT, ");
        sql.append(" AC_IDS.FIRSTNAME, ");
        sql.append(" AC_IDS.LASTNAME ");
        sql.append("FROM AC_IDS AC_IDS INNER JOIN GT_PROGRAM_TO_LOGIN GT_PROGRAM_TO_LOGIN ON AC_IDS.LOGINID = GT_PROGRAM_TO_LOGIN.LOGINID ");
        sql.append(" AND GT_PROGRAM_TO_LOGIN.LOGINID = (:loginid) ");
        NativeQuery query = session.createNativeQuery(sql.toString());
        //query.setParameter("caType", caType);
        //query.setParameter("groupId", groupId);*/
        Criteria cr = session.createCriteria(GtProgramToLogin.class);
        cr.add(Restrictions.eq("programCode", programCode));
        cr.add(Restrictions.eq("loginid", loginid));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        //cr.add(Restrictions.eq("RStatus", rstatus));
        GtProgramToLogin response = (GtProgramToLogin) cr.uniqueResult();
        return response;
    }

    public List<GtProgramToLogin> getProgramToLoginList(String programCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtProgramToLogin.class);
        cr.add(Restrictions.eq("programCode", programCode));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        List<GtProgramToLogin> response = cr.list();
        return response;
    }

    /*public GtProgramToLogin duplicateIntervalType(String programCode,String  List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtInterval.class);
        cr.add(Restrictions.eq("intervalType", intervalType));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GtInterval response = (GtInterval) cr.uniqueResult();
        return response;
    }*/
    public void saveOrUpdateProgramToLogin(GtProgramToLogin gtProgramToLogin, Boolean isNewRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                // set RStatus?
                session.save(gtProgramToLogin);
            } else {
                session.update(gtProgramToLogin);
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

    /*public void deleteProgramToLogin(GtProgramToLogin programToLogin) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(programToLogin);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }*/
}
