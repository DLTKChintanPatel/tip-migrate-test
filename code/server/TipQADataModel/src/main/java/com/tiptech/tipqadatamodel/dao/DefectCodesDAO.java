// LINT_TAG 6CEBF938136845BD315A2815E564C50A34E9286B99EE8C7BDDC51B3B3132DF98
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
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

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
        
        Criteria cr = session.createCriteria(GDefectCodes.class);
        
        if ("NC".equals(moduleType)) {
            cr.add(Restrictions.eq("appliesToNc", "T"));
        }
        
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("defectCode"));
        return (List<GDefectCodes>) cr.list();
    }
   
    @Transactional
    public GDefectCodes getDefectCode(String moduleType, String defectCode, List<String> businessUnits) { 
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GDefectCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("defectCode", defectCode));
        cr.add(Restrictions.eq("RStatus", "A"));
        if ("NC".equals(moduleType)) {
            cr.add(Restrictions.eq("appliesToNc", "T"));
        }
        List<GDefectCodes> defectCodes = cr.list();
        GDefectCodes result = !defectCodes.isEmpty() ? defectCodes.get(0) : new GDefectCodes();
        
        return result;
    }
    
    @Transactional
    public List<GDefectCodes> getDefectCodesForNc(List<String> businessUnits, String ncType, String useNcToDef){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDefectCodes.class);
        if(useNcToDef.equalsIgnoreCase("T")){
            DetachedCriteria detachedCr = DetachedCriteria.forClass(NcTypDefCdRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnits));
            detachedCr.add(Restrictions.eq("ncType", ncType));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("defectCode")));
            cr.add(Subqueries.propertyIn("defectCode", detachedCr));
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("appliesToNc","T"));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("defectCode"));
        List<GDefectCodes> defectCodeForNc = cr.list();   
        return defectCodeForNc;
    }
    
    @Transactional
    public List<GDefectCodes> getDefectCodesBasedOnProcCodeForNc(List<String> businessUnits, String processCode){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDefectCodes.class);
        DetachedCriteria detachedCr = DetachedCriteria.forClass(GProcessToDefectRel.class);
        detachedCr.add(Restrictions.in("businessUnit", businessUnits));
        detachedCr.add(Restrictions.eq("processCode", processCode));
        detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("defectCode")));
        cr.add(Subqueries.propertyIn("defectCode", detachedCr));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("appliesToNc","T"));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("defectCode"));
        List<GDefectCodes> defectCodeForNcBasedonProcCode = cr.list();   
        return defectCodeForNcBasedonProcCode;
    }
    
    @Transactional
    public List<GDefectCodes> getDefectCodesBasedOnDefLocForNc(List<String> businessUnits, String defectLocation){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDefectCodes.class);
        DetachedCriteria detachedCr = DetachedCriteria.forClass(GDefectLocRel.class);
        detachedCr.add(Restrictions.in("businessUnit", businessUnits));
        detachedCr.add(Restrictions.eq("defectLocation", defectLocation));
        detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("defectCode")));
        cr.add(Subqueries.propertyIn("defectCode", detachedCr));
        cr.add(Restrictions.eq("appliesToNc","T"));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("defectCode"));
        List<GDefectCodes> defectCodeForNcBasedonDefLoc = cr.list();   
        return defectCodeForNcBasedonDefLoc;
    }
    
    @Transactional
    public List<GDefectCodes> getDefectCodesBasedOnFactoryForNc(List<String> buList, String factoryCode){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDefectCodes.class);
        DetachedCriteria detachedCr = DetachedCriteria.forClass(GFctryDfctRel.class);
        detachedCr.add(Restrictions.in("businessUnit", buList));
        detachedCr.add(Restrictions.eq("factoryCode", factoryCode));
        detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("defectCode")));
        cr.add(Subqueries.propertyIn("defectCode", detachedCr));
        cr.add(Restrictions.eq("appliesToNc","T"));
        cr.add(Restrictions.in("businessUnit", buList));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("defectCode"));
        List<GDefectCodes> defectCodes = cr.list();   
        return defectCodes;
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
        SQLQuery query = session.createSQLQuery(sql.toString());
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
        SQLQuery query = session.createSQLQuery(sql.toString());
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
        Criteria cr = session.createCriteria(GDefectCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        if(!isNullorEmpty(request.getDefectCode())){
            if(request.getDefectCode().contains("%") || request.getDefectCode().contains("_")){
                cr.add(Restrictions.like("defectCode", request.getDefectCode()));
            }else{
                cr.add(Restrictions.eq("defectCode", request.getDefectCode()));
            }
        }
        if(!isNullorEmpty(request.getDefLongDesc())){
            if(request.getDefLongDesc().contains("%") || request.getDefLongDesc().contains("_")){
                cr.add(Restrictions.like("defLongDesc", request.getDefLongDesc()));
            }else{
                cr.add(Restrictions.eq("defLongDesc", request.getDefLongDesc()));
            }
        }
        
        if(!isNullorEmpty(request.getExcludeFromDpm())){
            cr.add(Restrictions.eq("excludeFromDpm", request.getExcludeFromDpm()));
        }
        
        if(!isNullorEmpty(request.getForceFailChain())){
            cr.add(Restrictions.eq("forceFailChain", request.getForceFailChain()));
        }
        
        if(!isNullorEmpty(request.getForceNcCreation())){
            cr.add(Restrictions.eq("forceNcCreation", request.getForceNcCreation()));
        }
        
        if(!isNullorEmpty(request.getUseForExcessiveDelidding())){
            cr.add(Restrictions.eq("useForExcessiveDelidding", request.getUseForExcessiveDelidding()));
        }
        
        if(!isNullorEmpty(request.getUseForEscessiveRework())){
            cr.add(Restrictions.eq("useForEscessiveRework", request.getUseForEscessiveRework()));
        }
        
        if(!isNullorEmpty(request.getForceCompDetails())){
            cr.add(Restrictions.eq("forceCompDetails", request.getForceCompDetails()));
        }
        
        if(!isNullorEmpty(request.getComponentDefect())){
            cr.add(Restrictions.eq("componentDefect", request.getComponentDefect()));
        }
        
        if(!isNullorEmpty(request.getAssembly())){
            cr.add(Restrictions.eq("assembly", request.getAssembly()));
        }
        
        if(!isNullorEmpty(request.getOperErrorDefect())){
            cr.add(Restrictions.eq("operErrorDefect", request.getOperErrorDefect()));
        }
        
        if(!isNullorEmpty(request.getAppliesToCh())){
            cr.add(Restrictions.eq("appliesToCh", request.getAppliesToCh()));
        }
        
        if(!isNullorEmpty(request.getAppliesToFracas())){
            cr.add(Restrictions.eq("appliesToFracas", request.getAppliesToFracas()));
        }
        
        if(!isNullorEmpty(request.getAppliesToSn())){
            cr.add(Restrictions.eq("appliesToSn", request.getAppliesToSn()));
        }
        
        if(!isNullorEmpty(request.getAppliesToSpr())){
            cr.add(Restrictions.eq("appliesToSpr", request.getAppliesToSpr()));
        }
        
        if(!isNullorEmpty(request.getAppliesToNc())){
            cr.add(Restrictions.eq("appliesToNc", request.getAppliesToNc()));
        }

        if(!isNullorEmpty(request.getAppliesToMtbfReporting())){
            cr.add(Restrictions.eq("appliesToMtbfReporting", request.getAppliesToMtbfReporting()));
        }

        if(!isNullorEmpty(request.getrStatus())){
            cr.add(Restrictions.eq("RStatus", request.getrStatus()));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        cr.addOrder(Order.asc("defectCode"));
        
        List<GDefectCodes> result = cr.list();
        return result;
    }
    
    @Transactional
    public GDefectCodes getDefectCode(String defectCode, List<String> businessUnits) { 
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GDefectCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("defectCode", defectCode));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GDefectCodes> defectCodes = cr.list();
        GDefectCodes result = !defectCodes.isEmpty() ? defectCodes.get(0) : new GDefectCodes();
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

    public List<GDefectCodes> getDefectCodeList(String defectCode, String rStatus, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "defectCode", defectCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!isNullorEmpty(rStatus)){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        
        List<GDefectCodes> defectCodesList = queryList(GDefectCodes.class, conditions);
        return defectCodesList;
    }
}
