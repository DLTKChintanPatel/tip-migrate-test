// LINT_TAG 11E40CA891B3C65B67AE0C37E0493567185B75A1C017551D10639337A5BE1B2C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.domain.RiTransactHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import java.util.List;
import static java.util.Objects.isNull;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "RiTransactDAO")
public class RiTransactDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(RiTransactDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Transactional
    public RiTransact getRiTransactByReceiverAndSerialNum(String businessUnit, String receiverNum, String serialNumber) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiTransact.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("beginningSn", serialNumber));
        cr.add(Restrictions.eq("receiverNum", receiverNum));
        cr.add(Restrictions.eq("RStatus", "A"));
        RiTransact riTransact = (RiTransact)cr.uniqueResult();
        return riTransact;
    }

    @Transactional
    public List<RiTransact> getRiTransactByReceiver(String businessUnit, String receiverNum) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiTransact.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("receiverNum", receiverNum));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<RiTransact> riTransactList = (List<RiTransact>)cr.list();
        return riTransactList;
    }

    @Transactional
    public boolean isRIHasDestroyedSerialNumber(String businessUnit, String serialNumber, String partNumber, String snUniqueOrSnPn) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiTransact.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("beginningSn", serialNumber));
        cr.add(Restrictions.eq("action", "D"));
        if("P".equals(snUniqueOrSnPn)) {
            cr.add(Restrictions.eq("partNumber", partNumber));
        }
        cr.add(Restrictions.eq("RStatus", "A"));
        List<RiTransact> riTransactList = (List<RiTransact>)cr.list();
        return (riTransactList.size() > 0);
    }

    @Transactional
    public boolean isRIHasScrappedSerialNumber(String businessUnit, String serialNumber, String partNumber, String snUniqueOrSnPn) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiTransact.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("beginningSn", serialNumber));
        cr.add(Restrictions.eq("action", "S"));
        if("P".equals(snUniqueOrSnPn)) {
            cr.add(Restrictions.eq("partNumber", partNumber));
        }
        cr.add(Restrictions.eq("RStatus", "A"));
        List<RiTransact> riTransactList = (List<RiTransact>)cr.list();
        return (riTransactList.size() > 0);
    }

    @Transactional
    public boolean isRIHasReturnedAndAcceptedSerialNumber(String businessUnit, String serialNumber, String partNumber, String snUniqueOrSnPn) {
        StringBuilder sb = new StringBuilder(1048);
        sb.append("Select * from RI_TRANSACT WHERE RI_TRANSACT.BUSINESS_UNIT = :businessUnit \n"
                + " AND RI_TRANSACT.R_STATUS = 'A' \n"
                + " AND RI_TRANSACT.BEGINNING_SN = :serialNumber \n"
                + " AND RI_TRANSACT_SN IN \n"
                + " (SELECT MAX(RI_TRANSACT_SN) \n"
                + " FROM RI_TRANSACT\n"
                + " WHERE RI_TRANSACT.BUSINESS_UNIT = :businessUnit \n"
                + " AND RI_TRANSACT.R_STATUS = 'A' \n"
                + " AND RI_TRANSACT.BEGINNING_SN = :serialNumber) \n");

        // Session session = sessionFactory.openSession();
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.addEntity(RiTransact.class);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("serialNumber", serialNumber);

        RiTransact result = (RiTransact)query.uniqueResult();
        if(isNull(result)) {
            return true; // if we do not find anything, means serial number is valid
        } else {
            if(result.getAction().equals("A")) {
                return true;
            } else {
                return false;
            }
        }
    }

    public RiTransact getRiTransact(Session session, long riTransactPk) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiTransact> criteria = builder.createQuery(RiTransact.class);
        Root<RiTransact> root = criteria.from(RiTransact.class);
        criteria.select(root).where(builder.equal(root.get("riTransactPk"), riTransactPk));
        List<RiTransact> tlist = session.createQuery(criteria).getResultList();
        if(tlist.isEmpty()) {
            return null;
        }
        return tlist.get(0);
    }

    @Transactional
    public RiTransact getLastRiTransact(List<String> buList, List<String> partList, String serialNum) {
        StringBuilder sb = new StringBuilder(256);

        sb.append("SELECT * \n");
        sb.append("FROM RI_TRANSACT \n");
        sb.append("WHERE BUSINESS_UNIT IN ( :buList ) \n");
        sb.append("AND PART_NUMBER IN ( :partList ) \n");
        sb.append("AND BEGINNING_SN = :serialNum \n");
        sb.append("AND R_STATUS = 'A' \n");
        sb.append("ORDER BY DATE_TRANSACT DESC \n");

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.addEntity(RiTransact.class);

        query.setParameterList("buList", buList);
        query.setParameterList("partList", partList);
        query.setParameter("serialNum", serialNum);

        List<RiTransact> qlist = query.list();
        RiTransact response = null;
        if(qlist != null && qlist.size() > 0) {
            // most recent record
            response = qlist.get(0);
        }
        return response;

    }
    
    @Transactional
    public List<RiTransact> getRiTransactList(String businessUnit, String serialNumber, String partNumber) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiTransact.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("beginningSn", serialNumber));
        cr.add(Restrictions.eq("partNumber", partNumber));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<RiTransact> riTransactList = cr.list();
        return riTransactList;
    }

    @Transactional
    public RiTransact saveRiTransact(RiTransact riTransact) {
        Session session = sessionFactory.getCurrentSession();

        return saveRiTransact(session, riTransact);
    }

    public RiTransact saveRiTransact(Session session, RiTransact riTransact) {
        boolean isNew = false;
        if(riTransact.getRiTransactSn() == 0) {
            isNew = true;
            // get ritransactSn
            ZNextId zNext = getNext("RI_TRANSACT", riTransact.getBusinessUnit(), "RI_TRANSACT_SN");
            riTransact.setRiTransactSn(zNext.getNextId());
            riTransact.setRevision(1L);
        } else {
            long rev = riTransact.getRevision();
            rev++;
            riTransact.setRevision(rev);
        }
        session.flush();
        session.clear();
        if(isNew) {
            session.save(riTransact);
        } else {
            session.update(riTransact);
        }

        RiTransactHist hist = new RiTransactHist();
        PropertyHelper.copyProperties(riTransact, hist, PropertyHelper.getNullPropertyNames(riTransact));
        session.save(hist);

        return riTransact;
    }

    public int deleteRiRecordTransacts(Session session, String receiverNum, String businessUnit) {
        StringBuilder sql = new StringBuilder(128);
        sql.append("DELETE FROM RI_TRANSACT \n");
        sql.append("WHERE RECEIVER_NUM = :rn \n");
        sql.append("AND BUSINESS_UNIT = :bu ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("rn", receiverNum);
        query.setParameter("bu", businessUnit);

        int cnt = query.executeUpdate();

        return cnt;
    }

    public int deleteRiRecordTransactHists(Session session, String receiverNum, String businessUnit) {
        StringBuilder sql = new StringBuilder(128);
        sql.append("DELETE FROM RI_TRANSACT_HIST \n");
        sql.append("WHERE RECEIVER_NUM = :rn \n");
        sql.append("AND BUSINESS_UNIT = :bu ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("rn", receiverNum);
        query.setParameter("bu", businessUnit);

        int cnt = query.executeUpdate();

        return cnt;
    }
}
