// LINT_TAG 56E69FF9CB03D9BE2FF24D23684C20DAC7DD51373228405F6FE7D8F8CF57713C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GDispCodes;
import com.tiptech.tipqadatamodel.domain.GSecToDisCdRel;
import com.tiptech.tipqadatamodel.domain.NcTypDisCdRel;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.Level;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import static com.tiptech.tipqadatamodel.dao.NonconformanceListDAO.logger;

/**
 *
 * @author mwi
 */

@Repository(value = "DispositionCodesDAO")
@Transactional
public class DispositionCodesDAO extends BaseDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    public List<GDispCodes> getDispositionCodes(List<String> businessUnits, String useRelation, String aTypeCode) {
        StringBuilder sql = new StringBuilder(2048);

        if ("T".equals(useRelation)) {
            sql.append("SELECT GDC.* ");
            sql.append("FROM G_DISP_CODES GDC, NC_TYP_DIS_CD_REL NC ");
            sql.append("WHERE (GDC.DIS_CODE = NC.DIS_CODE) AND (GDC.R_STATUS = :RSTATUS) ");
            sql.append("AND (GDC.BUSINESS_UNIT = NC.ORIG_BUSINESS_UNIT) ");
            sql.append("AND NC.NC_TYPE = :NCTYPE ");
            sql.append("AND GDC.BUSINESS_UNIT IN (:BUSINESS_UNIT) ");
            sql.append("ORDER BY GDC.DIS_CODE");
        } else {
            sql.append("SELECT GDC.* ");
            sql.append("FROM G_DISP_CODES GDC ");
            sql.append("WHERE (GDC.R_STATUS = :RSTATUS) ");
            sql.append("AND GDC.BUSINESS_UNIT IN :BUSINESS_UNIT ");
            sql.append("ORDER BY GDC.DIS_CODE");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.addEntity(GDispCodes.class);

        if ("T".equals(useRelation)) {
           query.setParameter("NCTYPE", aTypeCode);
        }

        query.setParameter("RSTATUS", "A");

        query.setParameterList("BUSINESS_UNIT", businessUnits);

        logger.log(Level.DEBUG, "The query information is: " + sql.toString());
        logger.log(Level.DEBUG,
            " BUSINESS UNITS = " + businessUnits.toString() + " NC TYPE =" + aTypeCode);

        List gdispcodes = query.list();
        return gdispcodes;
    }

    public List<GDispCodes> getAllDispositionCodes(List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<OrderCondition> orders = new ArrayList<>();
		orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "disCode"));
        List<GDispCodes> gDispositionCodes = queryList(GDispCodes.class, conditions, orders, session);
        return gDispositionCodes;
    }
    
    public List<NcTypDisCdRel> getNcTypeToDispCodeDataByNcType(List<String> businessUnits, String ncType) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncType", ncType));
        List<NcTypDisCdRel> gDispositionCodes = queryList(NcTypDisCdRel.class, conditions, session);
        return gDispositionCodes;
    }

    public List<GDispCodes> getAllDispositionCodesForNc(List<String> businessUnits, String businessUnit, String ncType, String useNcToDisRel, List<String> securityGroups) {
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(businessUnit);
        Session session = sessionFactory.getCurrentSession();
        // A user can be part of multiple security's, each can have 0-N GSecToDisCdRel records
        //  If there are 0 in the Rel table, the user can see all of them, else see a distict set of the combined values
        // If useNcToDisRel then limit the result set to only those GDispCodes that are assigned to this NC Type
        // If not useNcToDisRel and 0 GSecToDisCdRel records, user should see all GDispCodes

        Set<String> dispCodesBasedOnSecurity = new HashSet<>();

        // 1st check to be sure all security groups have records in
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<String> criteria = builder.createQuery(String.class);
        Root<GSecToDisCdRel> root = criteria.from(GSecToDisCdRel.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        predicates.add(builder.in(root.get("securityGroup")).value(securityGroups));
        criteria.select(root.get("securityGroup"))
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .distinct(true);
        List<String> gSecToDisCdRelCheck = session.createQuery(criteria).getResultList();

        if (gSecToDisCdRelCheck.size() == securityGroups.size() || "T".equals(gBusinessUnit.getForceDefectCodeBySecgroup())) {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
            conditions.add(new QueryCondition(ConditionType.IN, "securityGroup", securityGroups));
            List<GSecToDisCdRel> gSecToDisCdRelRecords = queryList(GSecToDisCdRel.class, conditions, session);

            gSecToDisCdRelRecords.forEach((temp) -> {
                dispCodesBasedOnSecurity.add(temp.getDisCode());
            });
        }

        CriteriaBuilder criteriaBuilder = session.getCriteriaBuilder();
        CriteriaQuery<GDispCodes> criteriaQuery = criteriaBuilder.createQuery(GDispCodes.class);
        Root<GDispCodes> gDispCodesRoot = criteriaQuery.from(GDispCodes.class);
        List<Predicate> predicateList = new ArrayList<>();

        if (useNcToDisRel != null && useNcToDisRel.equalsIgnoreCase("T")) {
            Subquery<String> subquery = criteriaQuery.subquery(String.class);
            Root<NcTypDisCdRel> subRoot = subquery.from(NcTypDisCdRel.class);
            List<Predicate> subPredicates = new ArrayList<>();
            subPredicates.add(criteriaBuilder.in(subRoot.get("businessUnit")).value(businessUnits));
            subPredicates.add(criteriaBuilder.equal(subRoot.get("ncType"), ncType));
            subquery.select(subRoot.get("disCode"))
                    .where(criteriaBuilder.and(subPredicates.toArray(new Predicate[subPredicates.size()])))
                    .groupBy(subRoot.get("disCode"));
            predicateList.add(criteriaBuilder.in(gDispCodesRoot.get("disCode")).value(subquery));
        }

        predicateList.add(criteriaBuilder.in(gDispCodesRoot.get("businessUnit")).value(businessUnits));
        predicateList.add(criteriaBuilder.equal(gDispCodesRoot.get("RStatus"), "A"));
        criteriaQuery.select(gDispCodesRoot)
                .where(criteriaBuilder.and(predicateList.toArray(new Predicate[predicateList.size()])))
                .orderBy(criteriaBuilder.asc(gDispCodesRoot.get("disCode")));
        List<GDispCodes> defectCodeForNc = session.createQuery(criteriaQuery).getResultList();

        //If ForceDefectCodeBySecgroup is F then use GSecToDisCdRel only if it's not empty
        //If ForceDefectCodeBySecgroup is T then force use of GSecToDisCdRel. It doesn't matter if it empty or not
        if ("T".equals(gBusinessUnit.getForceDefectCodeBySecgroup())) {
            List<GDispCodes> defectCodeForNcFinal = new ArrayList<>();
            for(GDispCodes tempGDispCodes: defectCodeForNc){
                if(dispCodesBasedOnSecurity.contains(tempGDispCodes.getDisCode())){
                    defectCodeForNcFinal.add(tempGDispCodes);
                }
            }
            return defectCodeForNcFinal;
        }
        return defectCodeForNc;
    }

    public GDispCodes getActiveDisposition(String disCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.IN, "disCode", disCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        GDispCodes gDispositionCode = querySingle(session, GDispCodes.class, conditions);
        return gDispositionCode;
    }

    public GDispCodes getDisposition(String disCode, List<String> businessUnit) {
        return getDisposition(disCode, businessUnit, sessionFactory.getCurrentSession());
    }
    
    public GDispCodes getDisposition(String disCode, List<String> businessUnit,Session session) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "disCode", disCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        GDispCodes gDispositionCode = querySingle(session, GDispCodes.class, conditions);
        return gDispositionCode;
    }
    
    public List<GDispCodes> getDispositionCodeList(List<String> businessUnits, List<String> mrpList) {
        return getDispositionCodeList(sessionFactory.getCurrentSession(), businessUnits, mrpList);
    }

    public List<GDispCodes> getDispositionCodeList(Session session, List<String> businessUnits, List<String> mrpList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "mrpDisCode", mrpList));
        List<OrderCondition> orders = new ArrayList<>();
		orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "disCode"));
        List<GDispCodes> dispositionCodeList = queryList(GDispCodes.class, conditions, orders, session);
        return dispositionCodeList;
    }
    
    public List<GDispCodes> getDispositionCodeList(List<String> businessUnits, String disCode, String disLongDesc, String mrpDisCode, String forceFailChain, String forcePopupComplete, String promptForConfigUpdate, String deviceHistoryCheck, String useForRework, String markNoNaAppr, String rStatus){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        if(!StringHelper.isNullorEmpty(rStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }else{
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(disCode)){
           if(disCode.contains("%") || disCode.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "disCode", disCode));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "disCode", disCode));
           }
        }
        if(!StringHelper.isNullorEmpty(disLongDesc)){
           if(disLongDesc.contains("%") || disLongDesc.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "disLongDesc", disLongDesc));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "disLongDesc", disLongDesc));
           }
        }
        if(!StringHelper.isNullorEmpty(mrpDisCode)){
           if(mrpDisCode.contains("%") || mrpDisCode.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "mrpDisCode", mrpDisCode));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "mrpDisCode", mrpDisCode));
           }
        }
        if(!StringHelper.isNullorEmpty(forceFailChain)){
           if(forceFailChain.contains("%") || forceFailChain.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "forceFailChain", forceFailChain));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "forceFailChain", forceFailChain));
           }
        }
        if(!StringHelper.isNullorEmpty(forcePopupComplete)){
           if(forcePopupComplete.contains("%") || forcePopupComplete.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "forcePopupComplete", forcePopupComplete));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "forcePopupComplete", forcePopupComplete));
           }
        }
        if(!StringHelper.isNullorEmpty(promptForConfigUpdate)){
           if(promptForConfigUpdate.contains("%") || promptForConfigUpdate.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "promptForConfigUpdate", promptForConfigUpdate));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "promptForConfigUpdate", promptForConfigUpdate));
           }
        }
        if(!StringHelper.isNullorEmpty(deviceHistoryCheck)){
           if(deviceHistoryCheck.contains("%") || deviceHistoryCheck.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "deviceHistoryCheck", deviceHistoryCheck));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "deviceHistoryCheck", deviceHistoryCheck));
           }
        }
        if(!StringHelper.isNullorEmpty(useForRework)){
           if(useForRework.contains("%") || useForRework.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "useForRework", useForRework));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "useForRework", useForRework));
           }
        }
        if(!StringHelper.isNullorEmpty(markNoNaAppr)){
           if(markNoNaAppr.contains("%") || markNoNaAppr.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "markNoNaAppr", markNoNaAppr));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "markNoNaAppr", markNoNaAppr));
           }
        }
        List<OrderCondition> orders = new ArrayList<>();
		orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "disCode"));
        List<GDispCodes> dispositionCodeList = queryList(GDispCodes.class, conditions, orders, session);
        return dispositionCodeList;
    }
    
    public void updateSaveDispositionCode(GDispCodes dispositionCode, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                dispositionCode.setRStatus("A");
                session.save(dispositionCode);
            }
            else{
                session.update(dispositionCode);
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }

    public List<GDispCodes> getGDispCodesList(List<String> dispCodes, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "disCode", dispCodes));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(GDispCodes.class, conditions);
    }

    public List<GDispCodes> getGDispCodes(List<String> businessUnitList, String rStatus){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        List<GDispCodes> gDispCodes = queryList(GDispCodes.class, conditions, session);
        return gDispCodes;
    }
}
