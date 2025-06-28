// LINT_TAG 286365AB8D66FD7E73483BF531DC2C4290CBE15F8B120CD46C404440E8632462
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.domain.CmType;
import com.tiptech.tipqadatamodel.dto.CmListEscalationRequestDTO;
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

@Repository(value = "CmEscalationDAO")
@Transactional
public class CmEscalationDAO extends BaseDAO {

    public List<CmType> getCmTypeListForBU(List<String > businessUnitList) {
        return getCmTypeListForBU(businessUnitList, null);
    }

    public List<CmType> getCmTypeListForBU(List<String> businessUnitList, List<String> viewAllowedCMTypes) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!isNull(viewAllowedCMTypes)) {
            conditions.add(new QueryCondition(ConditionType.IN, "type", viewAllowedCMTypes));
        }
        List<CmType> cmTypeList = queryList(CmType.class, conditions);

        return cmTypeList;
    }

    public List<CmRecord> getCmListForEscCm(CmListEscalationRequestDTO request, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CmRecord> criteria = builder.createQuery(CmRecord.class);
        Root<CmRecord> root = criteria.from(CmRecord.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(getPredicate(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList),  builder, root));
        if(!StringHelper.isNullorEmpty(request.getCmNumber())){
            if(request.getCmNumber().contains("%") || request.getCmNumber().contains("_")){
                predicates.add(getPredicate(new QueryCondition(ConditionType.LIKE, "cmnumber", request.getCmNumber()), builder, root));
            }else{
                predicates.add(getPredicate(new QueryCondition(ConditionType.EQ, "cmnumber", request.getCmNumber()), builder, root));
            }
        }
        if ( request.getSelectedCMStatus() != null && !request.getSelectedCMStatus().isEmpty() ) {
            predicates.add(getPredicate(new QueryCondition(ConditionType.IN, "cmStatus", request.getSelectedCMStatus()), builder, root));
        }
        if ( request.getSelectedCMType() != null && !request.getSelectedCMType().isEmpty() ) {
            predicates.add(getPredicate(new QueryCondition(ConditionType.IN, "cmType", request.getSelectedCMType()), builder, root));
        }

        if (!isNull(request.getNextEscDate())) {
            predicates.add(getPredicate(new QueryCondition(ConditionType.GE, "nextEscDate", request.getNextEscDate()), builder, root));
            predicates.add(getPredicate(new QueryCondition(ConditionType.LE, "nextEscDate", dateUtils.addOrSubtractSeconds(dateUtils.endDate(request.getNextEscDate()), -1)), builder, root));
        }

        Predicate supplierRestrictPredicate = utilDAO.getSupplierRestrictPredicates(root, builder,
                request.getSupplierSiteCodeMap(), "cmSupplier", "siteCode");
        if(!isNull(supplierRestrictPredicate)) {
            predicates.add(supplierRestrictPredicate);
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<CmRecord> cmRecordList = session.createQuery(criteria).getResultList();

        return cmRecordList;
    }
}
