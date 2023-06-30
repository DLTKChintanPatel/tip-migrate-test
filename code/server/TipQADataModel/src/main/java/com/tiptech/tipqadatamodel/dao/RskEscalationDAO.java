// LINT_TAG D02EE183C6B1B1585E9E62A9F2EDB2A787E3F38323DF727EE3BA80305EE966C0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.domain.RskType;
import com.tiptech.tipqadatamodel.dto.RskListEscalationRequestDTO;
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
import org.hibernate.query.NativeQuery;

@Repository(value = "RskEscalationDAO")
@Transactional
public class RskEscalationDAO extends BaseDAO {

    public List<RskType> getRskTypeListForBU(List<String> businessUnitList, List<String> allowedRskTypeList){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!isNull(allowedRskTypeList) && !allowedRskTypeList.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.IN, "type", allowedRskTypeList));
        }
        List<RskType> rskTypeList = queryList(RskType.class, conditions);

        return rskTypeList;
    }

    public List<RskRecord> getRskListForEscRsk(RskListEscalationRequestDTO request, List<String> businessUnitList) {

        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RskRecord> criteria = builder.createQuery(RskRecord.class);
        Root<RskRecord> root = criteria.from(RskRecord.class);

        List<Predicate> predicates = new ArrayList<>();


        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        if(!StringHelper.isNullorEmpty(request.getRskNumber())){
            if(request.getRskNumber().contains("%") || request.getRskNumber().contains("_")){
                predicates.add(builder.like(root.get("rsknumber"), request.getRskNumber()));
            }else{
                predicates.add(builder.equal(root.get("rsknumber"), request.getRskNumber()));
            }
        }
        if ( request.getSelectedRSKStatus() != null && !request.getSelectedRSKStatus().isEmpty() ) {
            predicates.add(builder.in(root.get("rskStatus")).value(request.getSelectedRSKStatus()));
        }
        if ( request.getSelectedRSKType() != null && !request.getSelectedRSKType().isEmpty() ) {
            predicates.add(builder.in(root.get("rskType")).value(request.getSelectedRSKType()));
        }

        if (!isNull(request.getNextEscDate())) {
            predicates.add(builder.greaterThanOrEqualTo(root.get("nextEscDate"), request.getNextEscDate()));
            predicates.add(builder.lessThanOrEqualTo(root.get("nextEscDate"), dateUtils.addDay(request.getNextEscDate(), 1)));
        }


        Predicate supplierPredicate = utilDAO.getSupplierRestrictPredicates(root, builder,
                    request.getSupplierSiteCodeMap(), "rskSupplier", "siteCode");
        if(!isNull(supplierPredicate)) {
                predicates.add(supplierPredicate);
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<RskRecord> rskRecordList = session.createQuery(criteria).getResultList();

        return rskRecordList;
    }

    public List<String> getAllowedBusinessUnitList(String loginId, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT AMA.BUSINESS_UNIT ");
        sql.append(" From AC_MODULE_ACCESS AMA ");
        sql.append(" Inner Join AC_ID_SECGRP_REL ASR On AMA.SECURITY_GROUP = ASR.SECURITY_GROUP And AMA.BUSINESS_UNIT = ASR.BUSINESS_UNIT ");
        sql.append(" Where AMA.MENU_ID = ");
        sql.append(" (Select AMW.MENU_ID ");
        sql.append(" From AC_MENU_WEB AMW ");
        sql.append("  Where AMW.MENU_ITEM = 'frmRskEscalation') ");
        sql.append(" And AMA.ACCESS_TYPE IN ('E', 'V') ");
        sql.append(" And ASR.LOGINID = :loginId ");
        sql.append(" And AMA.BUSINESS_UNIT in (:businessUnitList) ");

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
        query.setParameterList("businessUnitList", businessUnitList);

        List<String> allowedBusinessUnitList = query.list();

        return allowedBusinessUnitList;
    }
}
