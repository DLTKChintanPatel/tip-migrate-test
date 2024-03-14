// LINT_TAG E7B4B9E1879A95D5B58994796FBC266ACFC96D898C22D60CCF4616FD53192B87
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

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

@Repository(value = "FmeEscalationDAO")
@Transactional
public class FmeEscalationDAO extends BaseDAO {

    public List<FmeType> getFmeTypeListForBU(List<String> businessUnitList, List<String> allowedFmeTypeList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!isNull(allowedFmeTypeList) && !allowedFmeTypeList.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.IN, "type", allowedFmeTypeList));
        }
        List<FmeType> fmeTypeList = queryList(FmeType.class, conditions);

        return fmeTypeList;
    }

    public List<FmeRecord> getFmeListForEscFme(FmeListEscalationRequestDTO request, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<FmeRecord> criteria = builder.createQuery(FmeRecord.class);
        Root<FmeRecord> root = criteria.from(FmeRecord.class);

        List<Predicate> predicates = new ArrayList<>();

        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));

        if(!StringHelper.isNullorEmpty(request.getFmeNumber())){
            if(request.getFmeNumber().contains("%") || request.getFmeNumber().contains("_")){
                predicates.add(builder.like(root.get("fmenumber"), request.getFmeNumber()));
            }else{
                predicates.add(builder.equal(root.get("fmenumber"), request.getFmeNumber()));
            }
        }
        if ( request.getSelectedFMEStatus() != null && !request.getSelectedFMEStatus().isEmpty() ) {
            predicates.add(builder.in(root.get("fmeStatus")).value(request.getSelectedFMEStatus()));
        }
        if ( request.getSelectedFMEType() != null && !request.getSelectedFMEType().isEmpty() ) {
            predicates.add(builder.in(root.get("fmeType")).value(request.getSelectedFMEType()));
        }

        if (!isNull(request.getNextEscDate())) {
            predicates.add(builder.greaterThanOrEqualTo(root.get("nextEscDate"), request.getNextEscDate()));
            predicates.add(builder.lessThanOrEqualTo(root.get("nextEscDate"), dateUtils.addDay(request.getNextEscDate(), 1)));
        }
        Predicate supplierPredicate = utilDAO.getSupplierRestrictPredicates(root, builder, request.getSupplierSiteCodeMap(),
                "fmeSupplier", "siteCode");
        if(!isNull(supplierPredicate)) {
                predicates.add(supplierPredicate);
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<FmeRecord> fmeRecordList = session.createQuery(criteria).getResultList();

        return fmeRecordList;
    }
}
