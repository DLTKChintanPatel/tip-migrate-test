// LINT_TAG FC8A8D0534E47F9A91CE25432640CC0804E8B1AEB4D90733640F4FAF196A5796
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GClauseCode;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ClauseCodeDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ClauseCodeListRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes.MESSAGE_TYPE;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import static java.util.Objects.isNull;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author lgh
 */

@Repository(value = "GClauseDAO")
@Transactional
public class GClauseCodeDAO {
    @Autowired
    private SessionFactory sessionFactory;    
    
    public List<GClauseCode> listClauseCodes(List<String> businessUnits, ClauseCodeListRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GClauseCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        if(!StringHelper.isNullorEmpty(req.getRStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getRStatus()));
        }
        
        if(!StringHelper.isNullorEmpty(req.getClauseDesc())){
            if(req.getClauseDesc().contains("%") || req.getClauseDesc().contains("_")){
                cr.add(Restrictions.like("clauseDesc", req.getClauseDesc()));
            }else{
                cr.add(Restrictions.eq("clauseDesc", req.getClauseDesc()));
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getClauseCode())){
            if(req.getClauseCode().contains("%") || req.getClauseCode().contains("_")){
                cr.add(Restrictions.like("clauseCode", req.getClauseCode()));
            }else{
                cr.add(Restrictions.eq("clauseCode", req.getClauseCode()));
            }
        }
        cr.addOrder(Order.asc("clauseCode"));
    
        List<GClauseCode> clauseCodes = cr.list();
        return clauseCodes;    
    }

    public List<GClauseCode> getClauseCodes(List<String> businessUnits, String clauseCode) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GClauseCode.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("clauseCode", clauseCode));

        cr.addOrder(Order.desc("GClauseCodePk"));

        List<GClauseCode> clauseCodes = cr.list();
        return clauseCodes;
    }
    public void updateSaveClauseCode(GClauseCode clauseCode, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        if(isNew) {
            clauseCode.setRStatus("A");
            session.save(clauseCode);
        } else {
            session.update(clauseCode);
        }
    }
    public void saveOrUpdateClauseCode(GClauseCode clauseCode, boolean isNew) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try{
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(isNew) {
                clauseCode.setRStatus("A");
                session.save(clauseCode);
            }
            else {
                session.update(clauseCode);
            }
            tx.commit();
        } catch (Exception e){
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }
    
    public BaseDTO deleteOrReactivateClauseCode(ClauseCodeDeleteOrReactivateRequestDTO request, Date revisedDate, String revisedBy) {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GClauseCode> criteria = builder.createQuery(GClauseCode.class);
        Root<GClauseCode> root = criteria.from(GClauseCode.class);
        final List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(root.get("businessUnit"), request.getBusinessUnit()));
        predicates.add(builder.equal(root.get("clauseCode"), request.getClauseCode()));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GClauseCode> recordList = session.createQuery(criteria).getResultList();
        if(!isNull(recordList) && !recordList.isEmpty()) {
            GClauseCode record = recordList.get(0);
            record.setRevisedBy(revisedBy);
            record.setDateRevised(revisedDate);
            if("A".equals(record.getRStatus())) {
                record.setRStatus("I");
            } else {
                record.setRStatus("A");
            }
            session.update(record);
        } else {
            response.setMessage("CLAUSE_CODE_NOT_FOUND");
            response.setMessageType(MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
