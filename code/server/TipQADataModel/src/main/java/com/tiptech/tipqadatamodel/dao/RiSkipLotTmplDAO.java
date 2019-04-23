// LINT_TAG 61DE3CB102FB149F673DBEFDD9AF2CB8272E2A8B3DD8A5F269337C851E74C32E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiSkipLotTmpl;
import com.tiptech.tipqadatamodel.dto.RiSkipLotTmplListRequestDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import static java.util.Collections.list;
import java.util.List;
import static java.util.Objects.isNull;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.hibernate.Session;
import static org.hibernate.annotations.common.util.StringHelper.root;
import org.springframework.stereotype.Repository;

/**
 *
 * @author Paul
 */
@Repository(value = "RiSkipLotTmplDAO")
public class RiSkipLotTmplDAO {
    
    public RiSkipLotTmpl getRiSkipLotTmpl(Session session, String businessUnit, String partGroup) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiSkipLotTmpl> criteria = builder.createQuery(RiSkipLotTmpl.class);
        Root<RiSkipLotTmpl> root = criteria.from(RiSkipLotTmpl.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("partGroup"), partGroup));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        List<RiSkipLotTmpl> list = session.createQuery(criteria).getResultList();
        
        if(list.isEmpty()) {
            return null;
        }
        
        return list.get(0);
    }
    
    public List<RiSkipLotTmpl> getRiSkipLotTmplList(Session session, RiSkipLotTmplListRequestDTO req, List<String> businessUnits) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiSkipLotTmpl> criteria = builder.createQuery(RiSkipLotTmpl.class);
        Root<RiSkipLotTmpl> root = criteria.from(RiSkipLotTmpl.class);

        final List<Predicate> predicates = new ArrayList<>(5);

        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        if(!isNullorEmpty(req.getPartGroup())) {
            if(req.getPartGroup().contains("%") || req.getPartGroup().contains("_")) {
                predicates.add(builder.like(root.get("partGroup"), req.getPartGroup()));
            } else {
                predicates.add(builder.equal(root.get("partGroup"), req.getPartGroup()));
            }
        }
        if(!isNull(req.getSkipFrequency())) {
            predicates.add(builder.equal(root.get("skipFrequency"), req.getSkipFrequency()));
        }
        if(!isNull(req.getOverrideDays())) {
            predicates.add(builder.equal(root.get("overrideDays"), req.getOverrideDays()));
        }
        if(!isNull(req.getQualLotsReq())) {
            predicates.add(builder.equal(root.get("qualLotsReq"), req.getQualLotsReq()));
        }
        if(!isNull(req.getRStatus())) {
            predicates.add(builder.equal(root.get("RStatus"), req.getRStatus()));
        }
     
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        return session.createQuery(criteria).getResultList();
    }
    
    public void updateSaveRiSkipLotTmpl(Session session, RiSkipLotTmpl template, boolean isNew) {
        if(isNew) {
            session.save(template);
        } else {
            session.update(template);
        }
    }
}
