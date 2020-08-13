/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.LowerLevelAuditTrailDTO;
import com.tiptech.tipqadatamodel.dto.SnUpperLevelAuditTrailDTO;
import org.hibernate.*;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

@Repository(value = "SnUpperLevelDAO")
@Transactional
public class SnUpperLevelDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<LowerLevelAuditTrailDTO> getLowerLevelAuditTrail(String businessUnit, long ulsn, BigDecimal ulRev) throws Exception {

        if (businessUnit == null || ulRev == null) {
            return null;//Malformed input.
        }
        
        if (businessUnit != null) {
            businessUnit = businessUnit.trim();
        }

        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT  SN_LOWER_LEVEL.LL_SERIAL_NUMBER, SN_LOWER_LEVEL.LL_PART_NUMBER, SN_LOWER_LEVEL.LL_DESIGN_REVISION \n");
        sql.append("FROM SN_LOWER_LEVEL WHERE (BUSINESS_UNIT = :businessUnit) \n");
        sql.append("AND (LL_ULSN = :ulsn) \n");
        sql.append("AND (UL_REV = :ulRev) \n");

        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("ulsn", ulsn);
        query.setParameter("ulRev", ulRev);

        List<Object[]> queryResponse = query.list();
        List<LowerLevelAuditTrailDTO> response = new ArrayList();
        for (Object[] record : queryResponse) {
            response.add(new LowerLevelAuditTrailDTO(record));
        }

        return response;
    }

    public List<SnUpperLevelAuditTrailDTO> getUpperLevelAuditTrail(String businessUnit, String ulSerialNumber) throws Exception {

        if (businessUnit == null || ulSerialNumber == null) {
            return null;//Malformed input.
        }
        if (ulSerialNumber != null) {
            ulSerialNumber = ulSerialNumber.trim();
        }
        if (businessUnit != null) {
            businessUnit = businessUnit.trim();
        }

        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT  SN_UPPER_LEVEL.UL_REV, SN_UPPER_LEVEL.UL_PART_NUMBER, SN_UPPER_LEVEL.UL_OPERATION, \n");
        sql.append("SN_UPPER_LEVEL.UL_PART_REV, SN_UPPER_LEVEL.UL_BOM_REV, \n");
        sql.append("SN_UPPER_LEVEL.UL_QUANTITY FROM SN_UPPER_LEVEL \n");
        sql.append("WHERE (UL_SERIAL_NUMBER = :ulSerialNumber) \n");
        sql.append("AND (BUSINESS_UNIT = :businessUnit) \n");

        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        query.setParameter("ulSerialNumber", ulSerialNumber);
        query.setParameter("businessUnit", businessUnit);

        List<Object[]> queryResponse = query.list();
        List<SnUpperLevelAuditTrailDTO> response = new ArrayList();
        for (Object[] record : queryResponse) {
            response.add(new SnUpperLevelAuditTrailDTO(record));
        }
        return response;
    }

    public boolean saveOrUpdateSnUpperLevel(SnUpperLevel snUpperLevel) {
        Transaction tx = null;
        ZNextId zNextIdSnUpperLevel = null;
        if (snUpperLevel.getUlsn() == 0) {
            zNextIdSnUpperLevel = getNext("SN_UPPER_LEVEL", snUpperLevel.getBusinessUnit(), "ULSN");
            snUpperLevel.setUlsn(zNextIdSnUpperLevel.getNextId());
        }
        Session session = sessionFactory.openSession();
        Boolean success = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(snUpperLevel);
            tx.commit();
            session.close();
            success = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            success = false;
            throw e;
        } finally {
            session.close();
        }
        return success;
    }
    
     public List<SnUpperLevel> getSnUpperLevelByTraceability(String workOrder, String receiverNumber, String lotCode, String heatCode, String dateCode, String traceCode, String businessUnit, String partNumber, String serialNumber) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnUpperLevel.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("workOrder", workOrder));
        if(!isNullorEmpty(receiverNumber)){
            cr.add(Restrictions.eq("ulReceiverNumber", receiverNumber));
        }
        if(!isNullorEmpty(lotCode)){
            cr.add(Restrictions.eq("ulLotCode", lotCode));
        }
        if(!isNullorEmpty(heatCode)){
            cr.add(Restrictions.eq("ulHeatCode", heatCode));
        }
        if(!isNullorEmpty(dateCode)){
            cr.add(Restrictions.eq("ulDateCode", dateCode));
        }
        if(!isNullorEmpty(traceCode)){
            cr.add(Restrictions.eq("ulTraceCode", traceCode));
        }
        if(!isNullorEmpty(serialNumber)){
            cr.add(Restrictions.eq("ulSerialNumber", serialNumber));
        }
        if(!isNullorEmpty(partNumber)){
            cr.add(Restrictions.eq("ulPartNumber", partNumber));
        }
        List<SnUpperLevel> snUpperLevelList = cr.list();
        return snUpperLevelList;
    }
     
    public List<SnUpperLevel> getSnUpperLevelByTraceability(String workOrder, String receiverNumber, String lotCode, String heatCode, String dateCode, 
            String traceCode, String businessUnit, String partNumber, String serialNumber, String rStatus) {
        
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SnUpperLevel> criteria = builder.createQuery(SnUpperLevel.class);
        Root<SnUpperLevel> root = criteria.from(SnUpperLevel.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("workOrder"),  workOrder));
        if (!isNullorEmpty(receiverNumber)) {
            predicates.add(builder.equal(root.get("ulReceiverNumber"), receiverNumber));
        }
        if (!isNullorEmpty(lotCode)) {
            predicates.add(builder.equal(root.get("ulLotCode"), lotCode));
        }
        if (!isNullorEmpty(heatCode)) {
            predicates.add(builder.equal(root.get("ulHeatCode"), heatCode));
        }
        if (!isNullorEmpty(dateCode)) {
            predicates.add(builder.equal(root.get("ulDateCode"), dateCode));
        }
        if (!isNullorEmpty(traceCode)) {
             predicates.add(builder.equal(root.get("ulTraceCode"), traceCode));
        }
        if (!isNullorEmpty(serialNumber)) {
            predicates.add(builder.equal(root.get("ulSerialNumber"), serialNumber));
        }
        if (!isNullorEmpty(partNumber)) {
            predicates.add(builder.equal(root.get("ulPartNumber"), partNumber));
        }
        if (!isNullorEmpty(rStatus)) {
            predicates.add(builder.equal(root.get("RStatus"), rStatus));
        }
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.select(root).orderBy(builder.desc(root.get("ulsn")));
        List<SnUpperLevel> snUpperLevelList = session.createQuery(criteria).getResultList();
        return snUpperLevelList;
    }
     
    public SnUpperLevel getSnUpperLevel(long ulsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnUpperLevel.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("ulsn", ulsn));
        cr.add(Restrictions.eq("RStatus", "A"));
        SnUpperLevel snUpperLevel = (SnUpperLevel) cr.uniqueResult();

        return snUpperLevel;
    }

    public List<SnUpperLevel> getSnUpperLevelListByPartSerial(String partNumber, String serialNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnUpperLevel.class);
        cr.add(Restrictions.eq("ulPartNumber", partNumber));
        cr.add(Restrictions.eq("ulSerialNumber", serialNum));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        List<SnUpperLevel> snUpperLevelList = cr.list();
        return snUpperLevelList;
    }
}
