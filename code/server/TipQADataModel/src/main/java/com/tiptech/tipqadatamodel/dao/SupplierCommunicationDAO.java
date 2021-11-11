// LINT_TAG 172EF758F7DCCF08D36ACC99867AF71F4ACFC2CAEEE5013AEF956769D710EF3
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CmChangePriority;
import com.tiptech.tipqadatamodel.domain.GClassCode;
import com.tiptech.tipqadatamodel.domain.SrVendorLetter;
import com.tiptech.tipqadatamodel.domain.SrVendorLetterQm;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationSaveResponseDTO;

import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;

@Repository(value = "SupplierCommunicationDAO")
@Transactional
public class SupplierCommunicationDAO extends BaseDAO{
    
    public List<SrVendorLetter> getLetterSetupList(List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrVendorLetter.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        List<SrVendorLetter> letterSetup = cr.list();
        return letterSetup;
    }
    
    public SrVendorLetter getLetterSetup(String configName, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrVendorLetter.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("configName", configName));
        SrVendorLetter response = (SrVendorLetter) cr.uniqueResult();
        return response;
    }
    
    public SupplierCommunicationSaveResponseDTO saveLetterSetup(SrVendorLetter letterSetup, SrVendorLetterQm letterSetupQm, String databaseType){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        SupplierCommunicationSaveResponseDTO response = new SupplierCommunicationSaveResponseDTO();
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            Boolean isNewRecord = (letterSetup.getSrVendorLetterPk() < 1);
            session.saveOrUpdate(letterSetup);
            
            if (isNewRecord){
                letterSetupQm.setSrVendorLetterPk(letterSetup.getSrVendorLetterPk());
            }
                        
            session.saveOrUpdate(letterSetupQm);
            tx.commit(); 
            session.close();
            isSuccess = true;
            response.setLetterSetup(letterSetup);
            response.setLetterSetupQm(letterSetupQm);
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close();
            isSuccess = false;
            throw e; 
        } 
        response.setIsSuccess(isSuccess);
        return response;
    }
    
    public boolean deleteLetterSetup(SrVendorLetter letterSetup, SrVendorLetterQm letterSetupQm){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.delete(letterSetup); 
            session.delete(letterSetupQm);
            tx.commit(); 
            session.close(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close(); 
            isSuccess = false;
            throw e; 
        } 
        return isSuccess;   
    }
    
    public SrVendorLetterQm getLetterSetupQmDetail(long vendorLetterPk){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrVendorLetterQm.class);
        cr.add(Restrictions.eq("srVendorLetterPk", vendorLetterPk));
        SrVendorLetterQm letterSetupQm = (SrVendorLetterQm) cr.uniqueResult();
        return letterSetupQm;
    }
    
    public boolean checkForDuplicateLetterType(String configName, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrVendorLetter.class);
        cr.add(Restrictions.eq("configName", configName));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        boolean response = cr.list().size() > 0;
        return response;
    }

    public SrVendorLetter getLetterSetupPortalDefaultRecord(List<String> businessUnits){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "useAsPortalDefault", "T"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        return queryList(SrVendorLetter.class, conditions).get(0);
    }
}