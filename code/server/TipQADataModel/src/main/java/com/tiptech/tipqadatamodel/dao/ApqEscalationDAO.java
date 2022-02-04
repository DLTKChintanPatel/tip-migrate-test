// LINT_TAG 6F6A122C59FD9C9F52F316EDC57B9331F8CA8810F703FFC12F674C79DEB74A3B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.domain.ApqType;
import com.tiptech.tipqadatamodel.dto.ApqListEscalationRequestDTO;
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

@Repository(value = "ApqEscalationDAO")
@Transactional
public class ApqEscalationDAO extends BaseDAO {


    public List<ApqType> getApqTypeListForBU(List<String> businessUnitList) {
        return getApqTypeListForBU( businessUnitList, null);
    }

    public List<ApqType> getApqTypeListForBU(List<String> businessUnitList, List<String> viewAllowedApqTypeList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!isNull(viewAllowedApqTypeList) && !viewAllowedApqTypeList.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.IN, "type", viewAllowedApqTypeList));
        }
        List<ApqType> apqTypeList = queryList(ApqType.class, conditions);

        return apqTypeList;
    }

    public List<ApqRecord> getApqListForEscApq(ApqListEscalationRequestDTO request, List<String> businessUnitList, boolean isSupplierRestricted) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ApqRecord> criteria = builder.createQuery(ApqRecord.class);
        Root<ApqRecord> root = criteria.from(ApqRecord.class);

        List<Predicate> predicates = new ArrayList<>();

        predicates.add( getPredicate(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList), builder, root) );
        if(!StringHelper.isNullorEmpty(request.getApqNumber())){
            if(request.getApqNumber().contains("%") || request.getApqNumber().contains("_")){
                predicates.add(getPredicate(new QueryCondition(ConditionType.LIKE, "apqnumber", request.getApqNumber()), builder, root));
            }else{
                predicates.add(getPredicate(new QueryCondition(ConditionType.EQ, "apqnumber", request.getApqNumber()), builder, root));
            }
        }
        if ( request.getSelectedAPQStatus() != null && !request.getSelectedAPQStatus().isEmpty() ) {
            predicates.add(getPredicate(new QueryCondition(ConditionType.IN, "apqStatus", request.getSelectedAPQStatus()), builder, root));
        }
        if ( request.getSelectedAPQType() != null && !request.getSelectedAPQType().isEmpty() ) {
            predicates.add(getPredicate(new QueryCondition(ConditionType.IN, "apqType", request.getSelectedAPQType()), builder, root));
        }

        if (!isNull(request.getNextEscDate())) {
            predicates.add(getPredicate(new QueryCondition(ConditionType.GE, "nextEscDate", request.getNextEscDate()), builder, root));
            predicates.add(getPredicate(new QueryCondition(ConditionType.LE, "nextEscDate", dateUtils.addOrSubtractSeconds(dateUtils.endDate(request.getNextEscDate()), -1)), builder, root));
        }
        if(isSupplierRestricted) {
            Predicate additionalPredicate = utilDAO.getSupplierRestrictPredicates(root, builder,
                                                request.getSupplierSiteCodeMap(), "apqSupplier", "siteCode");
            if(!isNull(additionalPredicate)) {
                predicates.add(additionalPredicate);
            }
        }
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<ApqRecord> apqRecordList = session.createQuery(criteria).getResultList();

        return apqRecordList;
    }
}
