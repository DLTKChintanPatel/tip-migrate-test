// LINT_TAG 25CD6722A419C88FD93EF43C6A0A3F53FBF266148FDAA3D8A047DF5E97D4FF25
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GDefectLocRel;
import com.tiptech.tipqadatamodel.domain.GFctryDfctRel;
import com.tiptech.tipqadatamodel.domain.GProcessToDefectRel;
import com.tiptech.tipqadatamodel.domain.NcTypDefCdRel;
import com.tiptech.tipqadatamodel.dto.DefectCodeFindFormRequestDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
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
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

/**
 *
 * @author lgh
 */

@Repository(value = "DefectCodesDAO")
@Transactional
public class DefectCodesDAO extends BaseDAO {
    @Autowired
    private SessionFactory sessionFactory;

    @Transactional
    public List<GDefectCodes> getDefectCodes(String moduleType, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        return getDefectCodes(session, moduleType, businessUnits);
    }
    
    public List<GDefectCodes> getDefectCodes(Session session, String moduleType, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        if ("NC".equals(moduleType)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToNc", "T"));
        }

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "defectCode"));
        List<GDefectCodes> response = queryList(GDefectCodes.class, conditions, orders, session);
        return response;
    }
   
    @Transactional
    public GDefectCodes getDefectCode(String moduleType, String defectCode, List<String> businessUnits) { 
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "defectCode", defectCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        if ("NC".equals(moduleType)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToNc", "T"));
        }

        GDefectCodes result = querySingle(GDefectCodes.class, conditions);
        return result;
    }
    
    @Transactional
    public List<GDefectCodes> getDefectCodesForNc(List<String> businessUnits, String ncType, String useNcToDef){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GDefectCodes> criteria = builder.createQuery(GDefectCodes.class);
        Root<GDefectCodes> root = criteria.from(GDefectCodes.class);
        List<Predicate> predicates = new ArrayList<>();

        if("T".equalsIgnoreCase(useNcToDef)){
            Subquery<String> subquery = criteria.subquery(String.class);
            Root<NcTypDefCdRel> subRoot = subquery.from(NcTypDefCdRel.class);
            List<Predicate> subPredicates = new ArrayList<>();
            subPredicates.add(builder.in(subRoot.get("businessUnit")).value(businessUnits));
            subPredicates.add(builder.equal(subRoot.get("ncType"), ncType));
            subquery.select(subRoot.get("defectCode"))
                    .where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])))
                    .groupBy(subRoot.get("defectCode"));
            predicates.add(builder.in(root.get("defectCode")).value(subquery));
        }
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(root.get("appliesToNc"), "T"));
        predicates.add(builder.equal(root.get("RStatus"), "A"));

        criteria.select(root)
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(builder.asc(root.get("defectCode")));
        List<GDefectCodes> response = session.createQuery(criteria).getResultList();
        return response;
    }
    
    @Transactional
    public List<GDefectCodes> getDefectCodesBasedOnProcCodeForNc(List<String> businessUnits, String processCode){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GDefectCodes> criteria = builder.createQuery(GDefectCodes.class);
        Root<GDefectCodes> root = criteria.from(GDefectCodes.class);
        List<Predicate> predicates = new ArrayList<>();

        Subquery<String> subquery = criteria.subquery(String.class);
        Root<GProcessToDefectRel> subRoot = subquery.from(GProcessToDefectRel.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.in(subRoot.get("businessUnit")).value(businessUnits));
        subPredicates.add(builder.equal(subRoot.get("processCode"), processCode));
        subquery.select(subRoot.get("defectCode"))
                .where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])))
                .groupBy(subRoot.get("defectCode"));
        predicates.add(builder.in(root.get("defectCode")).value(subquery));

        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(root.get("appliesToNc"), "T"));
        predicates.add(builder.equal(root.get("RStatus"), "A"));

        criteria.select(root)
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(builder.asc(root.get("defectCode")));
        List<GDefectCodes> response = session.createQuery(criteria).getResultList();
        return response;
    }
    
    @Transactional
    public List<GDefectCodes> getDefectCodesBasedOnDefLocForNc(List<String> businessUnits, String defectLocation){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GDefectCodes> criteria = builder.createQuery(GDefectCodes.class);
        Root<GDefectCodes> root = criteria.from(GDefectCodes.class);
        List<Predicate> predicates = new ArrayList<>();

        Subquery<String> subquery = criteria.subquery(String.class);
        Root<GDefectLocRel> subRoot = subquery.from(GDefectLocRel.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.in(subRoot.get("businessUnit")).value(businessUnits));
        subPredicates.add(builder.equal(subRoot.get("defectLocation"), defectLocation));
        subquery.select(subRoot.get("defectCode"))
                .where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])))
                .groupBy(subRoot.get("defectCode"));
        predicates.add(builder.in(root.get("defectCode")).value(subquery));

        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(root.get("appliesToNc"), "T"));
        predicates.add(builder.equal(root.get("RStatus"), "A"));

        criteria.select(root)
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(builder.asc(root.get("defectCode")));
        List<GDefectCodes> response = session.createQuery(criteria).getResultList();
        return response;
    }
    
    @Transactional
    public List<GDefectCodes> getDefectCodesBasedOnFactoryForNc(List<String> buList, String factoryCode){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GDefectCodes> criteria = builder.createQuery(GDefectCodes.class);
        Root<GDefectCodes> root = criteria.from(GDefectCodes.class);
        List<Predicate> predicates = new ArrayList<>();

        Subquery<String> subquery = criteria.subquery(String.class);
        Root<GFctryDfctRel> subRoot = subquery.from(GFctryDfctRel.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.in(subRoot.get("businessUnit")).value(buList));
        subPredicates.add(builder.equal(subRoot.get("factoryCode"), factoryCode));
        subquery.select(subRoot.get("defectCode"))
                .where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])))
                .groupBy(subRoot.get("defectCode"));
        predicates.add(builder.in(root.get("defectCode")).value(subquery));

        predicates.add(builder.in(root.get("businessUnit")).value(buList));
        predicates.add(builder.equal(root.get("appliesToNc"), "T"));
        predicates.add(builder.equal(root.get("RStatus"), "A"));

        criteria.select(root)
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(builder.asc(root.get("defectCode")));
        List<GDefectCodes> response = session.createQuery(criteria).getResultList();
        return response;
    }
    
    public List<GDefectCodes> getDefectCodesSN(SnSetupDTO snSetup, String operationCode, String masterBusinessUnit){
        return getDefectCodesSN(snSetup, operationCode, null, null, masterBusinessUnit);
    }
    
    @Transactional
    public List<GDefectCodes> getDefectCodesSN(SnSetupDTO snSetup, String operationCode, Long planNumber, Long planRevision, String masterBusinessUnit){
        if (planNumber == null) {
            planNumber = 0L;
        }
        if (planRevision == null) {
            planRevision = 0L;
        }
        StringBuilder sql = new StringBuilder(512);
        sql.append(" SELECT DEFECT_CODE, DEF_LONG_DESC, R_STATUS, EXCLUDE_FROM_DPM, BUSINESS_UNIT, " +
                "APPLIES_TO_FRACAS, APPLIES_TO_NC, APPLIES_TO_SN, FORCE_FAIL_CHAIN, COMPONENT_DEFECT, " +
                "ASSEMBLY, OPER_ERROR_DEFECT, FORCE_NC_CREATION, APPLIES_TO_SPR, USE_FOR_EXCESSIVE_REWORK, " +
                "USE_FOR_EXCESSIVE_DELIDDING, APPLIES_TO_IP, FORCE_COMP_DETAILS, APPLIES_TO_CH, G_DEFECT_CODES_PK " +
                "FROM G_DEFECT_CODES \n");
        sql.append(" WHERE BUSINESS_UNIT IN (:businessUnitList) and APPLIES_TO_SN = 'T' \n");
        if("T".equals(snSetup.getUseOperationToDefectRel())){
                sql.append(" AND DEFECT_CODE IN (  \n");
                sql.append("     SELECT DEFECTCODE   \n");
                sql.append("     FROM G_OPERATION_TO_SN_DEFECT   \n");
                sql.append("     WHERE OPERATION_CODE = :operationCode\n");
                sql.append(" AND G_OPERATION_TO_SN_DEFECT.PLAN_NUMBER = :planNumber ");
                sql.append(" AND G_OPERATION_TO_SN_DEFECT.PLAN_REVISION = :planRevision ");
                sql.append("       AND BUSINESS_UNIT IN (:businessUnitList))  \n");            
        }
        //sql.append(" ORDER BY DEFECT_CODE \n");   
        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(snSetup.getBusinessUnit());
        if (masterBusinessUnit != null && !masterBusinessUnit.isEmpty()) {
            businessUnitList.add(masterBusinessUnit);
        }
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        
        if("T".equals(snSetup.getUseOperationToDefectRel())){
            query.setParameter("operationCode", operationCode);
            query.setParameter("planNumber", planNumber);
            query.setParameter("planRevision", planRevision);
        } 
        List<Object[]> queryResponse = query.list();
        List<GDefectCodes> response = new ArrayList();
        for (Object[] row : queryResponse){
            response.add(new GDefectCodes(row));
        }
        
        Collections.sort(response, new Comparator() {
            @Override
            public int compare(Object o1, Object o2) {
                assert (o1 != null && o1 instanceof GDefectCodes) : "Unsupported Comparison";
                assert (o2 != null && o2 instanceof GDefectCodes) : "Unsupported Comparison";
                GDefectCodes obj1 = (GDefectCodes) o1;
                GDefectCodes obj2 = (GDefectCodes) o2;
                return obj1.getDefectCode().compareTo(obj2.getDefectCode());
            }
        });
        return response;
    }
    
    /**
     *
     * @param typeCode
     * @param defectLocation
     * @param useDefToTypRel
     * @param useDefLocRel
     * @param aBusinessUnit
     * @param aParentBusinessUnit
     * @return
     */
    @Transactional
    public List<GDefectCodes> getDefectCodesNC(
            String typeCode,
            String defectLocation,
            String useDefToTypRel,
            String useDefLocRel,
            String aBusinessUnit,
            String aParentBusinessUnit) {

        StringBuilder sql = new StringBuilder(256);
        sql.append("SELECT DEFECT_CODE, DEF_LONG_DESC, R_STATUS, EXCLUDE_FROM_DPM, BUSINESS_UNIT, " +
                "APPLIES_TO_FRACAS, APPLIES_TO_NC, APPLIES_TO_SN, FORCE_FAIL_CHAIN, COMPONENT_DEFECT, ASSEMBLY, " +
                "OPER_ERROR_DEFECT, FORCE_NC_CREATION, APPLIES_TO_SPR, USE_FOR_EXCESSIVE_REWORK, USE_FOR_EXCESSIVE_DELIDDING, " +
                "APPLIES_TO_IP, FORCE_COMP_DETAILS, APPLIES_TO_CH, G_DEFECT_CODES_PK " +
                "FROM G_DEFECT_CODES \n");
        sql.append("WHERE BUSINESS_UNIT in (:businessUnitList) and (APPLIES_TO_NC = 'T') \n");
        sql.append(" AND (R_STATUS = 'A') \n");  
        if ("T".equals(useDefToTypRel)) {
            sql.append(" AND DEFECT_CODE IN (  \n");
            sql.append("     SELECT DEFECT_CODE   \n");
            sql.append("     FROM NC_TYP_DEF_CD_REL   \n");
            sql.append("     WHERE NC_TYPE = :typeCode \n");
            sql.append("     AND BUSINESS_UNIT in (:businessUnitList))  \n");
        }
        if ("T".equals(useDefLocRel) && defectLocation != null && !defectLocation.isEmpty()) {
            sql.append(" AND DEFECT_CODE IN (  \n");
            sql.append("     SELECT DEFECT_CODE   \n");
            sql.append("     FROM G_DEFECT_LOC_REL   \n");
            sql.append("     WHERE DEFECT_LOCATION = :defectLocation \n");
            sql.append("     AND BUSINESS_UNIT in (:businessUnitList))  \n");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(aBusinessUnit);
        if (aParentBusinessUnit != null && !aParentBusinessUnit.isEmpty()) {
            businessUnitList.add(aParentBusinessUnit);
        }
        query.setParameterList("businessUnitList", businessUnitList);
        if ("T".equals(useDefToTypRel)) {
            query.setParameter("typeCode", typeCode);
        }
        if ("T".equals(useDefLocRel) && defectLocation != null && !defectLocation.isEmpty()) {
            query.setParameter("defectLocation", defectLocation);
        }

        List<Object[]> queryResponse = query.list();
        List<GDefectCodes> response = new ArrayList();
        for (Object[] row : queryResponse) {
            response.add(new GDefectCodes(row));
        }
        Collections.sort(response, new Comparator() {
            @Override
            public int compare(Object o1, Object o2) {
                assert (o1 != null && o1 instanceof GDefectCodes) : "Unsupported Comparison";
                assert (o2 != null && o2 instanceof GDefectCodes) : "Unsupported Comparison";
                GDefectCodes obj1 = (GDefectCodes) o1;
                GDefectCodes obj2 = (GDefectCodes) o2;
                return obj1.getDefectCode().compareTo(obj2.getDefectCode());
            }
        });
        return response;
    }
    
    @Transactional
    public List<GDefectCodes> getDefectCodesList(DefectCodeFindFormRequestDTO request, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        if(!isNullorEmpty(request.getDefectCode())){
            if(request.getDefectCode().contains("%") || request.getDefectCode().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "defectCode", request.getDefectCode()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "defectCode", request.getDefectCode()));
            }
        }
        if(!isNullorEmpty(request.getDefLongDesc())){
            if(request.getDefLongDesc().contains("%") || request.getDefLongDesc().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "defLongDesc", request.getDefLongDesc()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "defLongDesc", request.getDefLongDesc()));
            }
        }
        
        if(!isNullorEmpty(request.getExcludeFromDpm())){
            conditions.add(new QueryCondition(ConditionType.EQ, "excludeFromDpm", request.getExcludeFromDpm()));
        }
        
        if(!isNullorEmpty(request.getForceFailChain())){
            conditions.add(new QueryCondition(ConditionType.EQ, "forceFailChain", request.getForceFailChain()));
        }
        
        if(!isNullorEmpty(request.getForceNcCreation())){
            conditions.add(new QueryCondition(ConditionType.EQ, "forceNcCreation", request.getForceNcCreation()));
        }
        
        if(!isNullorEmpty(request.getUseForExcessiveDelidding())){
            conditions.add(new QueryCondition(ConditionType.EQ, "useForExcessiveDelidding", request.getUseForExcessiveDelidding()));
        }
        
        if(!isNullorEmpty(request.getUseForExcessiveRework())){
            conditions.add(new QueryCondition(ConditionType.EQ, "useForExcessiveRework", request.getUseForExcessiveRework()));
        }
        
        if(!isNullorEmpty(request.getForceCompDetails())){
            conditions.add(new QueryCondition(ConditionType.EQ, "forceCompDetails", request.getForceCompDetails()));
        }
        
        if(!isNullorEmpty(request.getComponentDefect())){
            conditions.add(new QueryCondition(ConditionType.EQ, "componentDefect", request.getComponentDefect()));
        }
        
        if(!isNullorEmpty(request.getAssembly())){
            conditions.add(new QueryCondition(ConditionType.EQ, "assembly", request.getAssembly()));
        }
        
        if(!isNullorEmpty(request.getOperErrorDefect())){
            conditions.add(new QueryCondition(ConditionType.EQ, "operErrorDefect", request.getOperErrorDefect()));
        }

        if(!isNullorEmpty(request.getAppliesToIp())){
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToIp", request.getAppliesToIp()));
        }

        if(!isNullorEmpty(request.getAppliesToCh())){
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCh", request.getAppliesToCh()));
        }
        
        if(!isNullorEmpty(request.getAppliesToFracas())){
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToFracas", request.getAppliesToFracas()));
        }
        
        if(!isNullorEmpty(request.getAppliesToSn())){
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToSn", request.getAppliesToSn()));
        }
        
        if(!isNullorEmpty(request.getAppliesToSpr())){
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToSpr", request.getAppliesToSpr()));
        }
        
        if(!isNullorEmpty(request.getAppliesToNc())){
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToNc", request.getAppliesToNc()));
        }

        if(!isNullorEmpty(request.getAppliesToMtbfReporting())){
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToMtbfReporting", request.getAppliesToMtbfReporting()));
        }

        if(!isNullorEmpty(request.getrStatus())){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", request.getrStatus()));
        }else{
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }

        if (request.isFromMDDefectCodeScreen()) {
            conditions.add(new QueryCondition(ConditionType.NOT_IN, "defectCode", "0"));
        }

        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "defectCode"));
        
        List<GDefectCodes> result = queryList(GDefectCodes.class, conditions, orders, session);
        return result;
    }

    @Transactional
    public GDefectCodes getDefectCode(String defectCode, List<String> businessUnits) {
        return getDefectCode(defectCode, businessUnits, null);
    }
    
    @Transactional
    public GDefectCodes getDefectCode(String defectCode, List<String> businessUnits, String busninessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "defectCode", defectCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        List<GDefectCodes> defectCodeList = queryList(GDefectCodes.class, conditions);
        GDefectCodes result = null;

        if(defectCodeList != null && defectCodeList.size() > 0){
            if(busninessUnit!= null){
                result = defectCodeList.stream().filter(x -> x.getBusinessUnit().equals(busninessUnit)).findFirst().orElse(null);
            }
            if(result == null){
                result = defectCodeList.get(0);
            }
        }
        return result;
    }
    
    public void updateSaveDefectCode(GDefectCodes defectCode, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                defectCode.setRStatus("A");
                session.save(defectCode);
            }
            else{
                session.update(defectCode);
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

    public List<GDefectCodes> getDefectCodeList(List<String> defectCodes, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(BaseDAO.ConditionType.IN, "defectCode", defectCodes));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<GDefectCodes> defectCodesList = queryList(GDefectCodes.class, conditions);
        return defectCodesList;
    }

    public GDefectCodes getDefectCode(String defectCode, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "defectCode", defectCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        
        GDefectCodes defectCodesList = querySingle(GDefectCodes.class, conditions);
        return defectCodesList;
    }

    public List<GDefectCodes> getGDefectCodes(List<String> businessUnitList, String appliesTo, String rStatus){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (!isNullorEmpty(appliesTo)) {
            conditions.add(new QueryCondition(ConditionType.EQ, appliesTo, "T"));
        }
        if (!isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        List<GDefectCodes> gDefectCodes = queryList(GDefectCodes.class, conditions, session);
        return gDefectCodes;
    }
}
