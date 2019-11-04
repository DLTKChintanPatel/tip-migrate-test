// LINT_TAG B8F7C2A0DFD65BDB331D7AF44DF3A3F22A0C6A0CD501599BCE027FF175E2C3DE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrPartNumberStatus;
import com.tiptech.tipqadatamodel.domain.SrQicRanks;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import static java.util.Objects.isNull;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "QicRanksDAO")
@Transactional
public class QicRanksDAO extends BaseDAO{
    
    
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
    
    public void updateSrQICRanksRecord(SrQicRanks rrQicRanksRecord){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.update(rrQicRanksRecord);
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
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.save(rrQicRanksRecord);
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
    
    public Boolean addQicOnCategoryUpdate(String supplierNumber, String srCategory, String qicCode, String businessUnit, long qicWeight, String siteCode, long attachmentGrp){
        String sql = "INSERT INTO SR_QIC_RANKS (SUPPLIER_NUMBER, QIC_CODE, QIC_WEIGHT, QIC_RANK, BUSINESS_UNIT, SR_CATEGORY, SITE_CODE, ATTACHMENT_GRP) \n"+
                    "values (:supplierNumber, :qicCode, :qicWeight, :qicRank, :businessUnit, :srCategory, :siteCode, :attachmentGrp)";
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
    
    public void addQicOnCategoryUpdate(Session session, String supplierNumber, String srCategory, String qicCode, String businessUnit, long qicWeight, String siteCode, long rank, long attachmentGrp){
        String sql = "INSERT INTO SR_QIC_RANKS (SUPPLIER_NUMBER, QIC_CODE, QIC_WEIGHT, QIC_RANK, BUSINESS_UNIT, SR_CATEGORY, SITE_CODE, ATTACHMENT_GRP) \n"+
                    "values (:supplierNumber, :qicCode, :qicWeight, :qicRank, :businessUnit, :srCategory, :siteCode, :attachmentGrp)";
        SQLQuery query = session.createSQLQuery(sql);
        query.setParameter("supplierNumber", supplierNumber);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("srCategory", srCategory);
        query.setParameter("qicCode", qicCode);
        query.setParameter("qicRank", rank);
        query.setParameter("qicWeight", qicWeight);
        query.setParameter("siteCode", siteCode);
        query.setParameter("attachmentGrp", attachmentGrp);
        query.executeUpdate();
    }
    
    private SrPartNumberStatus getRecordByQicCode(String businessUnit, String srCategory, String qicCode, String supplierNumber, String siteCode) {
       Session session = sessionFactory.getCurrentSession();
       Criteria cr = session.createCriteria(SrPartNumberStatus.class);
       cr.add(Restrictions.eq("businessUnit", businessUnit));
       cr.add(Restrictions.eq("srCategory", srCategory));
       cr.add(Restrictions.eq("qicCode", qicCode));
       cr.add(Restrictions.eq("supplierNumber", supplierNumber));
       cr.add(Restrictions.eq("siteCode", siteCode));
       SrPartNumberStatus response = (SrPartNumberStatus) cr.uniqueResult();
       return response;
    }
    
    public void processQicRanks(Session session, String srCategory, String supplierNumber, String defaultSiteCode, String siteCode, String businessUnit) {
        List<SrQicRanks> qicRanks = getSrQICRankList(srCategory, businessUnit, defaultSiteCode, supplierNumber);
        for (SrQicRanks qicRank : qicRanks) {
            String qicCode = qicRank.getQicCode();
            if (!isNull(getRecordByQicCode(businessUnit, srCategory, qicCode, supplierNumber, siteCode))) {
                qicRank.setSiteCode(siteCode);
                session.save(qicRank);
            }
        }
    }
    
}
