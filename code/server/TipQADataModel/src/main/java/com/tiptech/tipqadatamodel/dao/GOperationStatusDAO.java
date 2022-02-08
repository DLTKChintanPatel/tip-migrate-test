// LINT_TAG 5D9374A49B5D8C509A15C135721AA6EA6CF8B7F363B1549B7406769AFD0A3B84
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GOperationStatusHist;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GOperationStatusDAO")
@Transactional
public class GOperationStatusDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(GOperationStatusDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    //TODO: Convert into Dynamic module list
    @Transactional
    public List<String> getOperationStatusCodeListForIp(List<String> businessUnitList, String applyToModule) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<String> criteria = builder.createQuery(String.class);
        Root<GOperationStatus> root = criteria.from(GOperationStatus.class);
        criteria.select(root.get("statusCode")).where(
                builder.in(root.get("businessUnit")).value(businessUnitList),
                builder.equal(root.get("appliesToIp"), "T")
        );
        List<String> statusList = session.createQuery(criteria).getResultList();

        return statusList;
    }

    @Transactional
    public List<GOperationStatus> getOperationStatusList(List<String> buList, String applyToModule) {
        Session session = sessionFactory.getCurrentSession();
        return getOperationStatusList(session, buList, applyToModule);
    }

    public List<GOperationStatus> getOperationStatusList(Session session, List<String> buList, String applyToModule) {

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GOperationStatus> criteria = builder.createQuery(GOperationStatus.class);
        Root<GOperationStatus> root = criteria.from(GOperationStatus.class);

        List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.in(root.get("businessUnit")).value(buList));
        predicates.add(builder.equal(root.get("rStatus"), "A"));
        switch (applyToModule) {
            case "IP":
                predicates.add(builder.equal(root.get("appliesToIp"), "T"));
                break;
            case "RI":
                predicates.add(builder.equal(root.get("appliesToRi"), "T"));
                break;
            case "AM":
                predicates.add(builder.equal(root.get("appliesToAm"), "T"));
                break;
            case "GT":
                predicates.add(builder.equal(root.get("appliesToGt"), "T"));
                break;
            default:
                break;
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(root.get("statusCode")));

        List<GOperationStatus> statusList = session.createQuery(criteria).getResultList();

        return statusList;
    }
    
    @Transactional
    public List<GOperationStatus> getCriteriaStatusList(GOperationStatus operationStatus, String RStatus, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GOperationStatus> criteria = builder.createQuery(GOperationStatus.class);
        Root<GOperationStatus> root = criteria.from(GOperationStatus.class);

        List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));

        if(!StringHelper.isNullorEmpty(RStatus)){
            predicates.add(builder.equal(root.get("rStatus"), RStatus));
        }else{
            predicates.add(builder.equal(root.get("rStatus"), "A"));
        }
  
        if(!StringHelper.isNullorEmpty(operationStatus.getStatusCode())){
            if(operationStatus.getStatusCode().contains("%") || operationStatus.getStatusCode().contains("_")){
                predicates.add(builder.like(root.get("statusCode"), operationStatus.getStatusCode()));
            }else{
                predicates.add(builder.equal(root.get("statusCode"), operationStatus.getStatusCode()));
            }
        }
        
        if(!StringHelper.isNullorEmpty(operationStatus.getStatusCodeDesc())){
            if(operationStatus.getStatusCodeDesc().contains("%") || operationStatus.getStatusCodeDesc().contains("_")){
                predicates.add(builder.like(root.get("statusCodeDesc"), operationStatus.getStatusCodeDesc()));
            }else{
                predicates.add(builder.equal(root.get("statusCodeDesc"), operationStatus.getStatusCodeDesc()));
            }
        }
        
        if(!StringHelper.isNullorEmpty(operationStatus.getAppliesToAm())){
            predicates.add(builder.equal(root.get("appliesToAm"), operationStatus.getAppliesToAm()));
        }
        
        if(!StringHelper.isNullorEmpty(operationStatus.getAppliesToGt())){
            predicates.add(builder.equal(root.get("appliesToGt"), operationStatus.getAppliesToGt()));
        }
        
        if(!StringHelper.isNullorEmpty(operationStatus.getAppliesToIp())){
            predicates.add(builder.equal(root.get("appliesToIp"), operationStatus.getAppliesToIp()));
        }
        
        if(!StringHelper.isNullorEmpty(operationStatus.getAppliesToRi())){
            predicates.add(builder.equal(root.get("appliesToRi"), operationStatus.getAppliesToRi()));
        }
        
        if(!StringHelper.isNullorEmpty(operationStatus.getAmComplete())){
            predicates.add(builder.equal(root.get("amComplete"), operationStatus.getAmComplete()));
        }
        
        if(!StringHelper.isNullorEmpty(operationStatus.getGtComplete())){
            predicates.add(builder.equal(root.get("gtComplete"), operationStatus.getGtComplete()));
        }
        
        if(!StringHelper.isNullorEmpty(operationStatus.getIpComplete())){
            predicates.add(builder.equal(root.get("ipComplete"), operationStatus.getIpComplete()));
        }
        
        if(!StringHelper.isNullorEmpty(operationStatus.getAppliesToRi())){
            predicates.add(builder.equal(root.get("riComplete"), operationStatus.getAppliesToRi()));
        }
        
        if(!StringHelper.isNullorEmpty(operationStatus.getExcludeCriteriaReportsAm())){
            predicates.add(builder.equal(root.get("excludeCriteriaReportsAm"), operationStatus.getExcludeCriteriaReportsAm()));
        }
        
        if(!StringHelper.isNullorEmpty(operationStatus.getExcludeCriteriaReportsGt())){
            predicates.add(builder.equal(root.get("excludeCriteriaReportsGt"), operationStatus.getExcludeCriteriaReportsGt()));
        }
        
        if(!StringHelper.isNullorEmpty(operationStatus.getExcludeCriteriaReportsIp())){
            predicates.add(builder.equal(root.get("excludeCriteriaReportsIp"), operationStatus.getExcludeCriteriaReportsIp()));
        }
        
        if(!StringHelper.isNullorEmpty(operationStatus.getExcludeCriteriaReportsRi())){
            predicates.add(builder.equal(root.get("excludeCriteriaReportsRi"), operationStatus.getExcludeCriteriaReportsRi()));
        }
        
        if(!StringHelper.isNullorEmpty(operationStatus.getSuppressCriteriaMeasureAm())){
            predicates.add(builder.equal(root.get("suppressCriteriaMeasureAm"), operationStatus.getSuppressCriteriaMeasureAm()));
        }
        
        if(!StringHelper.isNullorEmpty(operationStatus.getSuppressCriteriaMeasureGt())){
            predicates.add(builder.equal(root.get("suppressCriteriaMeasureGt"), operationStatus.getSuppressCriteriaMeasureGt()));
        }
        
        if(!StringHelper.isNullorEmpty(operationStatus.getSuppressCriteriaMeasureIp())){
            predicates.add(builder.equal(root.get("suppressCriteriaMeasureIp"), operationStatus.getSuppressCriteriaMeasureIp()));
        }
        
        if(!StringHelper.isNullorEmpty(operationStatus.getSuppressCriteriaMeasureRi())){
            predicates.add(builder.equal(root.get("suppressCriteriaMeasureRi"), operationStatus.getSuppressCriteriaMeasureRi()));
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GOperationStatus> response = session.createQuery(criteria).getResultList();

        return response;
    }
    

    @Transactional
    public GOperationStatus getCriteriaStatus(String criteriaStatus, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        return getCriteriaStatus(session, criteriaStatus, businessUnitList);
    }

    public GOperationStatus getCriteriaStatus(Session session, String criteriaStatus, List<String> businessUnitList) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GOperationStatus> criteria = builder.createQuery(GOperationStatus.class);
        Root<GOperationStatus> root = criteria.from(GOperationStatus.class);

        List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(root.get("statusCode"), criteriaStatus));
        predicates.add(builder.equal(root.get("rStatus"), "A"));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        List<GOperationStatus> list = session.createQuery(criteria).getResultList();
        GOperationStatus response = null;
        if (!list.isEmpty()) {
            response = list.get(0);
        }

        return response;
    }

    @Transactional
    public List<GOperationStatus> getCriteriaStatusList(String criteriaStatus, List<String> businessUnitList, String rStatus) {
        Session session = sessionFactory.getCurrentSession();
        return getCriteriaStatusList(session, criteriaStatus, businessUnitList, rStatus);
    }

    public List<GOperationStatus> getCriteriaStatusList(Session session, String criteriaStatus, List<String> businessUnitList, String rStatus) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GOperationStatus> criteria = builder.createQuery(GOperationStatus.class);
        Root<GOperationStatus> root = criteria.from(GOperationStatus.class);

        List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(root.get("statusCode"), criteriaStatus));
        if(!StringHelper.isNullorEmpty(rStatus)){
            predicates.add(builder.equal(root.get("rStatus"), rStatus));
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<GOperationStatus> response = session.createQuery(criteria).getResultList();
        
        return response;
    }
    
    public List<GOperationStatusHist> getCriteriaStatusHist(String statusCode, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GOperationStatusHist> criteria = builder.createQuery(GOperationStatusHist.class);
        Root<GOperationStatusHist> root = criteria.from(GOperationStatusHist.class);

        List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(root.get("statusCode"), statusCode));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GOperationStatusHist> response = session.createQuery(criteria).getResultList();

        return response;
    }
    
    public void saveCriteriaStatus(Session session, GOperationStatus os) {
        if (os.getgOperationStatusPk() < 1) {
            session.save(os);
        } else {
            session.update(os);
        }
        GOperationStatusHist statusHist = new GOperationStatusHist();
        PropertyHelper.copyProperties(os, statusHist);
        session.save(statusHist);
    }

    public List<GOperationStatus> getOperationStatusList(List<String> statusCodeList, List<String> businessUnitList) {
        List<GOperationStatus> gOperationStatusResponseList = new ArrayList<>();
        List<BaseDAO.QueryCondition> conditions = new ArrayList<>();
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "statusCode", statusCodeList));
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "businessUnit", businessUnitList));
        gOperationStatusResponseList = queryList(GOperationStatus.class, conditions);

        return gOperationStatusResponseList;
    }
}
