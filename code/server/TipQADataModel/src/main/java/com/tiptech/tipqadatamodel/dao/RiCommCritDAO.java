// LINT_TAG A049E700DEA4953875682EF51992FCAD4FD7F042A8711A3F24A6B214C6A4E63F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "RiCommCritDAO")
@Transactional
public class RiCommCritDAO {
    
    final static Logger logger = LogManager.getLogger(RiCommCritDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<RiCommCrit> getRiCommonCriteriaList(String critCode, String critDesc, String classification, Date revisedDateFrom, Date revisedDateTo, 
            String revisedBy, String skillLevel, String accountability, List<String> businessUnitList){
        List<RiCommCrit> responseList = null;
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<RiCommCrit> criteria = builder.createQuery(RiCommCrit.class);
            Root<RiCommCrit> root = criteria.from(RiCommCrit.class);

            /** Build Predicate List Begins */
            final List<Predicate> predicates = new ArrayList<>();
            if (!isNullorEmpty(critCode)) {
                if (critCode.contains("%") || critCode.contains("_")) {
                    predicates.add(builder.like(root.<String>get("critCode"), critCode));
                } else {
                    predicates.add(builder.equal(root.get("critCode"), critCode));
                }
            }

            if (!isNullorEmpty(critDesc)) {
                if (critDesc.contains("%") || critDesc.contains("_")) {
                    predicates.add(builder.like(root.<String>get("critDesc"), critDesc));
                } else {
                    predicates.add(builder.equal(root.get("critDesc"), critDesc));
                }
            }
            
            if (!isNullorEmpty(classification)) {
                if (classification.contains("%") || classification.contains("_")) {
                    predicates.add(builder.like(root.<String>get("classification"), classification));
                } else {
                    predicates.add(builder.equal(root.get("classification"), classification));
                }
            }
            
            if (!isNullorEmpty(revisedBy)) {
                if (revisedBy.contains("%") || revisedBy.contains("_")) {
                    predicates.add(builder.like(root.<String>get("whoModified"), revisedBy));
                } else {
                    predicates.add(builder.equal(root.get("whoModified"), revisedBy));
                }
            }
            
            if (!isNullorEmpty(skillLevel)) {
                if (skillLevel.contains("%") || skillLevel.contains("_")) {
                    predicates.add(builder.like(root.<String>get("skillLevel"), skillLevel));
                } else {
                    predicates.add(builder.equal(root.get("skillLevel"), skillLevel));
                }
            }
            
//            if (!StringHelper.isNullorEmpty(rStatus)) {
//                predicates.add(builder.equal(root.get("RStatus"), rStatus));
//            }
            
            if (businessUnitList != null && !businessUnitList.isEmpty()) {
                predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
            }
            
            if(!isNullorEmpty((accountability))) {
                predicates.add(builder.equal(root.get("accountability"), accountability));
            }
                        
            if(revisedDateFrom != null) {
                predicates.add(builder.greaterThanOrEqualTo(root.<Date>get("critDate"), revisedDateFrom));
            }
            
            if(revisedDateTo != null){
                predicates.add(builder.lessThanOrEqualTo(root.<Date>get("critDate"), revisedDateTo));
            }
            
            /** Build Predicate List Ends */
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            responseList = session.createQuery(criteria).getResultList();
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        return responseList;

    }
    
}
