// LINT_TAG 445158BA61F87508D4AAB4603450A0F61521873956883F3D6E156412FB83421C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChCostWorkType;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "ChCostWorkTypeDAO")
@Transactional
public class ChCostWorkTypeDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public ChCostWorkType getCostWorkType(String sourceCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChCostWorkType> criteria = builder.createQuery(ChCostWorkType.class);
        Root<ChCostWorkType> root = criteria.from(ChCostWorkType.class);
        criteria.select(root).where(
            builder.equal(root.get("costWorkType"), sourceCode),
            builder.in(root.get("businessUnit")).value(businessUnits)
        );
        ChCostWorkType chCostWorkType = session.createQuery(criteria).uniqueResult();
        return chCostWorkType;
    } 
    
    public List<ChCostWorkType> getCostWorkType(List<String> businessUnits, String RStatus) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChCostWorkType> criteria = builder.createQuery(ChCostWorkType.class);
        Root<ChCostWorkType> root = criteria.from(ChCostWorkType.class);
        criteria.select(root).where(
            builder.in(root.get("businessUnit")).value(businessUnits),
            builder.equal(root.get("RStatus"), RStatus)
        );
        List<ChCostWorkType> chCostWorkType = session.createQuery(criteria).getResultList();
        return chCostWorkType;
    } 

}
