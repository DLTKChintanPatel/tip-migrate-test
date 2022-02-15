// LINT_TAG FF5DEA9C35EEF859FC83F5388E75DE6EE9DCF0B0C4E3D7909FD706ED2B699C7E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.FmeRecord;
import com.tiptech.tipqadatamodel.domain.FmeType;
import com.tiptech.tipqadatamodel.dto.FmeListEscalationRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

@Repository(value = "FmeEscalationDAO")
@Transactional
public class FmeEscalationDAO extends BaseDAO {

    public List<FmeType> getFmeTypeListForBU(List<String> businessUnitList, List<String> viewAllowedFmeTypeList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!isNull(viewAllowedFmeTypeList) && !viewAllowedFmeTypeList.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.IN, "type", viewAllowedFmeTypeList));
        }
        List<FmeType> fmeTypeList = queryList(FmeType.class, conditions);

        return fmeTypeList;
    }

    public List<FmeRecord> getFmeListForEscFme(FmeListEscalationRequestDTO request, List<String> businessUnitList, boolean isSupplierRestricted) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<FmeRecord> criteria = builder.createQuery(FmeRecord.class);
        Root<FmeRecord> root = criteria.from(FmeRecord.class);

        List<Predicate> predicates = new ArrayList<>();

        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        //conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));

        if(!StringHelper.isNullorEmpty(request.getFmeNumber())){
            if(request.getFmeNumber().contains("%") || request.getFmeNumber().contains("_")){
                //conditions.add(new QueryCondition(ConditionType.LIKE, "fmenumber", request.getFmeNumber()));
                predicates.add(builder.like(root.get("fmenumber"), request.getFmeNumber()));
            }else{
                //conditions.add(new QueryCondition(ConditionType.EQ, "fmenumber", request.getFmeNumber()));
                predicates.add(builder.equal(root.get("fmenumber"), request.getFmeNumber()));
            }
        }
        if ( request.getSelectedFMEStatus() != null && !request.getSelectedFMEStatus().isEmpty() ) {
            //conditions.add(new QueryCondition(ConditionType.IN, "fmeStatus", request.getSelectedFMEStatus()));
            predicates.add(builder.in(root.get("fmeStatus")).value(request.getSelectedFMEStatus()));
        }
        if ( request.getSelectedFMEType() != null && !request.getSelectedFMEType().isEmpty() ) {
            //conditions.add(new QueryCondition(ConditionType.IN, "fmeType", request.getSelectedFMEType()));
            predicates.add(builder.in(root.get("fmeType")).value(request.getSelectedFMEType()));
        }

        if (!isNull(request.getNextEscDate())) {
            //conditions.add(new QueryCondition(ConditionType.GE, "nextEscDate", request.getNextEscDate()));
            //conditions.add(new QueryCondition(ConditionType.LE, "nextEscDate", dateUtils.addDay(request.getNextEscDate(), 1)));
            predicates.add(builder.greaterThanOrEqualTo(root.get("nextEscDate"), request.getNextEscDate()));
            predicates.add(builder.lessThan(root.get("nextEscDate"), dateUtils.addDay(request.getNextEscDate(), 1)));
        }
        if(isSupplierRestricted) {
            Predicate additionalPredicate = utilDAO.getSupplierRestrictPredicates(root, builder,
                    request.getSupplierSiteCodeMap(), "fmeSupplier", "siteCode");
            if(!isNull(additionalPredicate)) {
                predicates.add(additionalPredicate);
            }
        }
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<FmeRecord> fmeRecordList = session.createQuery(criteria).getResultList();

        return fmeRecordList;
    }
}
