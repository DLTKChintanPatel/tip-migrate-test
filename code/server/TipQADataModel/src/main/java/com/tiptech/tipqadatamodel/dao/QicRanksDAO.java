// LINT_TAG BBF8144FE9D7EF3BA358FD27B75B9FEDE4A8F93880A4256521D712D21D331CA9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrQicRanks;
import com.tiptech.tipqadatamodel.domain.SrQicRanksAudit;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "QicRanksDAO")
@Transactional
public class QicRanksDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger(QicRanksDAO.class);
    
    public List<SrQicRanks> getSrQICRankList(String srCategory, String businessUnit, String siteCode, String supplierNumber){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrQicRanks.class);
        cr.add(Restrictions.eq("supplierNumber", supplierNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("srCategory", srCategory));
        if(!StringHelper.isNullorEmpty(siteCode)){
            cr.add(Restrictions.eq("siteCode", siteCode));
        }
        List<SrQicRanks> qicRanksList = cr.list();
        return qicRanksList;
    }
    
    public List<SrQicRanksAudit> getSrQICRanksAudit(String srCategory, String businessUnit, String siteCode, String supplierNumber, String qicCode){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrQicRanksAudit.class);
        cr.add(Restrictions.eq("srCategory", srCategory));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        if(!StringHelper.isNullorEmpty(siteCode)){
            cr.add(Restrictions.eq("siteCode", siteCode));
        }
        cr.add(Restrictions.eq("supplierNumber", supplierNumber));
        cr.add(Restrictions.eq("qicCode", qicCode));
        List<SrQicRanksAudit> srQicRanksAudit = cr.list();
        return srQicRanksAudit;
    }
    
    public void updateSrQICRanksRecord(SrQicRanks rrQicRanksRecord){
        Transaction tx = null;
        SrQicRanksAudit srQicRanksAudit = new SrQicRanksAudit();
        PropertyHelper.copyProperties(rrQicRanksRecord, srQicRanksAudit);
        Session session = sessionFactory.openSession();
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.update(rrQicRanksRecord);
            session.save(srQicRanksAudit);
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

    public void saveSrQICRanksRecord(SrQicRanks rrQicRanksRecord) {
        Transaction tx = null;
        SrQicRanksAudit srQicRanksAudit = new SrQicRanksAudit();
        PropertyHelper.copyProperties(rrQicRanksRecord, srQicRanksAudit);
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.save(rrQicRanksRecord);
            session.save(srQicRanksAudit);
            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            logger.error("saveSrQICRanksRecord: " + rrQicRanksRecord, e);
            throw e;
        }
    }
    
    public Boolean deleteQicOnCategoryUpdate(String srCategory, String qicCode, String businessUnit){
        String sql = "delete from SR_QIC_RANKS \n"
                +" where BUSINESS_UNIT = :businessUnit \n"
                +" and SR_CATEGORY = :srCategory \n"
                +" and QIC_CODE = :qicCode";
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("srCategory", srCategory);
        query.setParameter("qicCode", qicCode);
        query.executeUpdate();
        return true;
    }
    
    public Boolean deleteQicOnSupplierUpdate(String supplier, String siteCode, String srCategory, String qicCode, String businessUnit, boolean manageSupplierBySiteCode){
        StringBuilder sql = new StringBuilder(512);
        sql.append("delete from SR_QIC_RANKS \n");
        sql.append(" where BUSINESS_UNIT = :businessUnit \n");
        sql.append(" and SR_CATEGORY = :srCategory \n");
        sql.append(" and SUPPLIER_NUMBER = :supplier \n");
        sql.append(" and QIC_CODE = :qicCode \n");
        if(manageSupplierBySiteCode){
            sql.append(" and SITE_CODE = :siteCode \n");
        }
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("supplier", supplier);
        if(manageSupplierBySiteCode){
            query.setParameter("siteCode", siteCode);
        }
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("srCategory", srCategory);
        query.setParameter("qicCode", qicCode);
        query.executeUpdate();
        return true;
    }
    
    public Boolean changeQicOnCategoryUpdate(String srCategory, String qicCode, String businessUnit, long qicWeight){
        String sql = "update SR_QIC_RANKS\n" +
                    " set \n" +
                    " QIC_WEIGHT = :qicWeight\n" +
                    " where\n"+
                    " BUSINESS_UNIT = :businessUnit AND \n"+
                    " QIC_CODE = :qicCode AND \n"+
                    " SR_CATEGORY = :srCategory";
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("srCategory", srCategory);
        query.setParameter("qicCode", qicCode);
        query.setParameter("qicWeight", qicWeight);
        query.executeUpdate();
        return true;
    }
    
    public Boolean addQicOnCategoryUpdate(String supplierNumber, String srCategory, String qicCode, String businessUnit, long qicWeight, String siteCode, long attachmentGrp, long revision){
        String sql = "INSERT INTO SR_QIC_RANKS (SUPPLIER_NUMBER, QIC_CODE, QIC_WEIGHT, QIC_RANK, BUSINESS_UNIT, SR_CATEGORY, SITE_CODE, ATTACHMENT_GRP, REVISION) \n"+
                    "values (:supplierNumber, :qicCode, :qicWeight, :qicRank, :businessUnit, :srCategory, :siteCode, :attachmentGrp, :revision)";
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql);
        query.setParameter("supplierNumber", supplierNumber);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("srCategory", srCategory);
        query.setParameter("qicCode", qicCode);
        query.setParameter("qicRank", 100);
        query.setParameter("qicWeight", qicWeight);
        query.setParameter("siteCode", siteCode);
        query.setParameter("attachmentGrp", attachmentGrp);
        query.setParameter("revision", revision);
        query.executeUpdate();
        return true;
    }
    
    public void deleteQicPerSupplier(Session session, String supplierNumber, String srCategory, String businessUnit){
        String sql = "delete from SR_QIC_RANKS \n"
                +" where BUSINESS_UNIT = :businessUnit \n"
                +" and SR_CATEGORY = :srCategory \n"
                +" and SUPPLIER_NUMBER = :supplierNumber "; 
        SQLQuery query = session.createSQLQuery(sql);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("srCategory", srCategory);
        query.setParameter("supplierNumber", supplierNumber);
        query.executeUpdate();
    }
    
    public void addQicOnCategoryUpdate(Session session, String supplierNumber, String srCategory, String qicCode, String businessUnit, long qicWeight, String siteCode, long rank, long attachmentGrp , long revision){
        String sql = "INSERT INTO SR_QIC_RANKS (SUPPLIER_NUMBER, QIC_CODE, QIC_WEIGHT, QIC_RANK, BUSINESS_UNIT, SR_CATEGORY, SITE_CODE, ATTACHMENT_GRP, REVISION) \n"+
                    "values (:supplierNumber, :qicCode, :qicWeight, :qicRank, :businessUnit, :srCategory, :siteCode, :attachmentGrp, :revision)";
        SQLQuery query = session.createSQLQuery(sql);
        query.setParameter("supplierNumber", supplierNumber);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("srCategory", srCategory);
        query.setParameter("qicCode", qicCode);
        query.setParameter("qicRank", rank);
        query.setParameter("qicWeight", qicWeight);
        query.setParameter("siteCode", siteCode);
        query.setParameter("attachmentGrp", attachmentGrp);
        query.setParameter("revision", revision);
        query.executeUpdate();
    }
    
    public boolean migrateQicRanks(Session session, String srCategory, String supplierNumber, String defaultSiteCode, String siteCode, String businessUnit, List<SrQicRanks> qicRanks, List<String> qicList) {
        boolean response = false;
        try {
            for (SrQicRanks qicRank : qicRanks) {
                String qicCode = qicRank.getQicCode();
                if (!qicRanks.contains(qicCode)) {
                    SrQicRanks qicRankWithSite = new SrQicRanks();
                    BeanUtils.copyProperties(qicRank, qicRankWithSite);
                    qicRankWithSite.setSiteCode(siteCode);
                    qicRankWithSite.setRevision(qicRankWithSite.getRevision() + 1);
                    session.save(qicRankWithSite);
                }
            }
            response = true;
        } catch (Throwable e) {
            response = false;
            logger.error(e.getMessage(), e);
            throw e;
        }
        
        return response;
    }
    
}
