// LINT_TAG 36DC8AFEEAABEFCD122C924498C950CD9C36E14CB231A3FF962D8889C4F4E99
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.SrVendorLetter;
import com.tiptech.tipqadatamodel.domain.SrVendorLetterQm;
import com.tiptech.tipqadatamodel.dto.SupplierCommunicationSaveResponseDTO;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "SupplierCommunicationDAO")
@Transactional
public class SupplierCommunicationDAO extends BaseDAO{

    public List<SrVendorLetter> getLetterSetupList(List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        return queryList(SrVendorLetter.class, conditions, session);
    }

    public SrVendorLetter getLetterSetup(String configName, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "configName", configName));
        return querySingle(session, SrVendorLetter.class, conditions);
    }
    
    public SupplierCommunicationSaveResponseDTO saveLetterSetup(SrVendorLetter letterSetup, SrVendorLetterQm letterSetupQm, String databaseType, SrVendorLetter letterSetupPrevDef){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        SupplierCommunicationSaveResponseDTO response = new SupplierCommunicationSaveResponseDTO();
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            Boolean isNewRecord = (letterSetup.getSrVendorLetterPk() < 1);
            session.saveOrUpdate(letterSetup);
            if (!Objects.isNull(letterSetupPrevDef) && letterSetup.getSrVendorLetterPk() != letterSetupPrevDef.getSrVendorLetterPk()) {
                session.saveOrUpdate(letterSetupPrevDef);
            }
            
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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "srVendorLetterPk", vendorLetterPk));
        SrVendorLetterQm letterSetupQm = querySingle(session, SrVendorLetterQm.class, conditions);
        return letterSetupQm;
    }

    public boolean checkForDuplicateLetterType(String configName, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "configName", configName));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        boolean response = queryList(SrVendorLetter.class, conditions, session).size() > 0;
        return response;
    }

    public SrVendorLetter getLetterSetupPortalDefaultRecord(List<String> businessUnits){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "useAsPortalDefault", "T"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<SrVendorLetter> results = queryList(SrVendorLetter.class, conditions);
        return results.size() == 0 ? null : results.get(0);
    }
}