// LINT_TAG 8C24ED55D621F4A8A748A99A3E6F2742598FB587EE1AC10061BBF5E15E071FA9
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
import java.util.Date;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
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
    
    public Boolean deleteQicOnCategoryUpdate(String srCategory, String qicCode, String businessUnit, boolean deleteAuditTable) { //TODO: done
        String tableName = deleteAuditTable ? "SR_QIC_RANKS_AUDIT" : "SR_QIC_RANKS";
        String sql = "delete from "
                + tableName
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
    
    public Boolean changeQicOnCategoryUpdate(String srCategory, String qicCode, String businessUnit, long qicWeight, String revisedBy, Date dateRevised) {
        String sql = "update SR_QIC_RANKS\n" +
                    " set \n" +
                    " QIC_WEIGHT = :qicWeight\n" +
                    ", REVISION = REVISION + 1 \n" +
                    ", REVISED_BY = :revisedBy \n" +
                    ", DATE_REVISED = :dateRevised \n" +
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
        query.setParameter("revisedBy", revisedBy);
        query.setParameter("dateRevised", dateRevised);
        query.executeUpdate();
        return true;
    }
    
    public void deleteQicPerSupplier(Session session, String supplierNumber, String srCategory, String businessUnit, boolean deleteAuditTable) {
        String tableName = deleteAuditTable ? "SR_QIC_RANKS_AUDIT" : "SR_QIC_RANKS";
        String sql = "delete from  "
                + tableName
                +" where BUSINESS_UNIT = :businessUnit \n"
                +" and SR_CATEGORY = :srCategory \n"
                +" and SUPPLIER_NUMBER = :supplierNumber "; 
        SQLQuery query = session.createSQLQuery(sql);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("srCategory", srCategory);
        query.setParameter("supplierNumber", supplierNumber);
        query.executeUpdate();
    }

    public void addQicOnCategoryUpdate(Session session, String supplierNumber, String srCategory, String qicCode, String businessUnit, long qicWeight, String siteCode, long rank, long attachmentGrp, long revision, String revisedBy, Date currentDate) {
        String sql = "INSERT INTO SR_QIC_RANKS (SUPPLIER_NUMBER, QIC_CODE, QIC_WEIGHT, QIC_RANK, BUSINESS_UNIT, SR_CATEGORY, SITE_CODE, ATTACHMENT_GRP, REVISION, DATE_REVISED, REVISED_BY) \n"+
                    "values (:supplierNumber, :qicCode, :qicWeight, :qicRank, :businessUnit, :srCategory, :siteCode, :attachmentGrp, :revision, :currentDate, :revisedBy)";
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameter("supplierNumber", supplierNumber);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("srCategory", srCategory);
        query.setParameter("qicCode", qicCode);
        query.setParameter("qicRank", rank);
        query.setParameter("qicWeight", qicWeight);
        query.setParameter("siteCode", siteCode);
        query.setParameter("attachmentGrp", attachmentGrp);
        query.setParameter("revision", revision);
        query.setParameter("currentDate", currentDate);
        query.setParameter("revisedBy", revisedBy);
        query.executeUpdate();
        addQicRankAuditRecord(session, supplierNumber, srCategory, qicCode, businessUnit, qicWeight,
                siteCode, rank, null, attachmentGrp, revision, revisedBy, currentDate);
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
                    SrQicRanksAudit srQicRanksAudit = new SrQicRanksAudit();
                    PropertyHelper.copyProperties(qicRankWithSite, srQicRanksAudit);
                    session.save(qicRankWithSite);
                    session.save(srQicRanksAudit);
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

    public void addQicRankAuditRecord(Session session, String supplierNumber, String srCategory, String qicCode, String businessUnit, long qicWeight, String siteCode, long rank, Long commentsMtsn, long attachmentGrp, long revision, String revisedBy, Date currentDate) {
        String sql = "INSERT INTO SR_QIC_RANKS_AUDIT (SUPPLIER_NUMBER, QIC_CODE, QIC_WEIGHT, QIC_RANK, BUSINESS_UNIT, SR_CATEGORY, SITE_CODE, COMMENTS_MTSN, ATTACHMENT_GRP, REVISION, DATE_REVISED, REVISED_BY) \n"+
                "values (:supplierNumber, :qicCode, :qicWeight, :qicRank, :businessUnit, :srCategory, :siteCode, :commentsMtsn, :attachmentGrp, :revision, :currentDate, :revisedBy)";
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameter("supplierNumber", supplierNumber);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("srCategory", srCategory);
        query.setParameter("qicCode", qicCode);
        query.setParameter("qicRank", rank);
        query.setParameter("qicWeight", qicWeight);
        query.setParameter("siteCode", siteCode);
        query.setParameter("commentsMtsn", commentsMtsn);
        query.setParameter("attachmentGrp", attachmentGrp);
        query.setParameter("revision", revision);
        query.setParameter("currentDate", currentDate);
        query.setParameter("revisedBy", revisedBy);
        query.executeUpdate();
    }

    public List<SrQicRanks> getSrQICRankListByCategoryAndQicCode(String srCategory, String qicCode, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrQicRanks.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("srCategory", srCategory));
        cr.add(Restrictions.eq("qicCode", qicCode));
        List<SrQicRanks> qicRanksList = cr.list();
        return qicRanksList;
    }

    public Boolean saveSrQicRankAuditList(List <SrQicRanksAudit> qicRanksAuditListToSave){
        Transaction tx = null;
        Boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(5000);
            for (SrQicRanksAudit ranksAudit : qicRanksAuditListToSave) {
                session.save(ranksAudit);
            }
            tx.commit();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            isSuccess = false;
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }
}
