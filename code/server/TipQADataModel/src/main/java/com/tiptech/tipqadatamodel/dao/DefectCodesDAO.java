/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GDefectLocRel;
import com.tiptech.tipqadatamodel.domain.GProcessToDefectRel;
import com.tiptech.tipqadatamodel.domain.NcTypDefCdRel;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.dto.FindFormDefectCodeRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import edu.emory.mathcs.backport.java.util.Collections;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author lgh
 */

@Repository(value = "DefectCodesDAO")
@Transactional
public class DefectCodesDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public List<GDefectCodes> getDefectCodes(String moduleType, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GDefectCodes.class);
        
        if ("NC".equals(moduleType)) {
            cr.add(Restrictions.eq("appliesToNc", "T"));
        }
        
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        return (List<GDefectCodes>) cr.list();
    }
   
    public GDefectCodes getDefectCode(String moduleType, String defectCode, List<String> businessUnits) { 
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GDefectCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("defectCode", defectCode));
        cr.add(Restrictions.eq("RStatus", "A"));
        if ("NC".equals(moduleType)) {
            cr.add(Restrictions.eq("appliesToNc", "T"));
        }
        
        return (GDefectCodes) cr.uniqueResult();
    }
    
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
        List<GDefectCodes> defectCodeForNc = cr.list();   
        return defectCodeForNc;
    }
    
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
        List<GDefectCodes> defectCodeForNcBasedonProcCode = cr.list();   
        return defectCodeForNcBasedonProcCode;
    }
    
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
        List<GDefectCodes> defectCodeForNcBasedonDefLoc = cr.list();   
        return defectCodeForNcBasedonDefLoc;
    }
    
    public List<GDefectCodes> getDefectCodesSN(SnSetup snSetup, String operationCode, String masterBusinessUnit){
        StringBuilder sql = new StringBuilder(256);
        sql.append(" SELECT * FROM G_DEFECT_CODES \n");
        sql.append(" WHERE BUSINESS_UNIT IN (:businessUnitList) and APPLIES_TO_SN = 'T' \n");
        if("T".equals(snSetup.getUseOperationToDefectRel())){
                sql.append(" AND DEFECT_CODE IN (  \n");
                sql.append("     SELECT DEFECTCODE   \n");
                sql.append("     FROM G_OPERATION_TO_SN_DEFECT   \n");
                sql.append("     WHERE OPERATION_CODE = :operationCode\n");
                sql.append("       AND BUSINESS_UNIT IN (:businessUnitList))  \n");            
        }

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
    public List<GDefectCodes> getDefectCodesNC(
            String typeCode,
            String defectLocation,
            String useDefToTypRel,
            String useDefLocRel,
            String aBusinessUnit,
            String aParentBusinessUnit) {

        StringBuilder sql = new StringBuilder(256);
        sql.append("SELECT * FROM G_DEFECT_CODES \n");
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

        return response;
    }
    
    public List<GDefectCodes> getDefectCodeList(List<String> businessUnits, FindFormDefectCodeRequestDTO req){
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GDefectCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        if(!StringHelper.isNullorEmpty(req.getDefectCode())){
            switch (req.getModuleType()){
                case "NC":
                    cr.add(Restrictions.eq("appliesToNc", "T"));
                    break;
                case "SPR":
                    cr.add(Restrictions.eq("appliesToSpr", "T"));
                    break;
                case "IP":
                    cr.add(Restrictions.eq("appliesToIp", "T"));
                    break;
                case "CH":
                    cr.add(Restrictions.eq("appliesToCh", "T"));
                    break;
                case "SN":
                    cr.add(Restrictions.eq("appliesToSn", "T"));
                    break;
                default:
                    break;
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getDefectCode())){
           if(req.getDefectCode().contains("%") || req.getDefectCode().contains("_")){
               cr.add(Restrictions.like("defectCode", req.getDefectCode()));
           }else{
               cr.add(Restrictions.eq("defectCode", req.getDefectCode()));
           }
        }
        if(!StringHelper.isNullorEmpty(req.getDefLongDesc())){
           if(req.getDefLongDesc().contains("%") || req.getDefLongDesc().contains("_")){
               cr.add(Restrictions.like("defLongDesc", req.getDefLongDesc()));
           }else{
               cr.add(Restrictions.eq("defLongDesc", req.getDefLongDesc()));
           }
        }
        if(!StringHelper.isNullorEmpty(req.getAppliesToFracas())){
           if(req.getAppliesToFracas().contains("%") || req.getAppliesToFracas().contains("_")){
               cr.add(Restrictions.like("appliesToFracas", req.getAppliesToFracas()));
           }else{
               cr.add(Restrictions.eq("appliesToFracas", req.getAppliesToFracas()));
           }
        }
        if(!StringHelper.isNullorEmpty(req.getExcludeFromDpm())){
           if(req.getExcludeFromDpm().contains("%") || req.getExcludeFromDpm().contains("_")){
               cr.add(Restrictions.like("excludeFromDpm", req.getExcludeFromDpm()));
           }else{
               cr.add(Restrictions.eq("excludeFromDpm", req.getExcludeFromDpm()));
           }
        }
        if(!StringHelper.isNullorEmpty(req.getForceFailChain())){
           if(req.getForceFailChain().contains("%") || req.getForceFailChain().contains("_")){
               cr.add(Restrictions.like("forceFailChain", req.getForceFailChain()));
           }else{
               cr.add(Restrictions.eq("forceFailChain", req.getForceFailChain()));
           }
        }
        if(!StringHelper.isNullorEmpty(req.getForceNcCreation())){
           if(req.getForceNcCreation().contains("%") || req.getForceNcCreation().contains("_")){
               cr.add(Restrictions.like("forceNcCreation", req.getForceNcCreation()));
           }else{
               cr.add(Restrictions.eq("forceNcCreation", req.getForceNcCreation()));
           }
        }
        if(!StringHelper.isNullorEmpty(req.getUseForExcessiveRework())){
           if(req.getUseForExcessiveRework().contains("%") || req.getUseForExcessiveRework().contains("_")){
               cr.add(Restrictions.like("useForExcessiveRework", req.getUseForExcessiveRework()));
           }else{
               cr.add(Restrictions.eq("useForExcessiveRework", req.getUseForExcessiveRework()));
           }
        }
        if(!StringHelper.isNullorEmpty(req.getUseForExcessiveDelidding())){
           if(req.getUseForExcessiveDelidding().contains("%") || req.getUseForExcessiveDelidding().contains("_")){
               cr.add(Restrictions.like("useForExcessiveDelidding", req.getUseForExcessiveDelidding()));
           }else{
               cr.add(Restrictions.eq("useForExcessiveDelidding", req.getUseForExcessiveDelidding()));
           }
        }
        if(!StringHelper.isNullorEmpty(req.getForceCompDetails())){
           if(req.getForceCompDetails().contains("%") || req.getForceCompDetails().contains("_")){
               cr.add(Restrictions.like("forceCompDetails", req.getForceCompDetails()));
           }else{
               cr.add(Restrictions.eq("forceCompDetails", req.getForceCompDetails()));
           }
        }
        if(!StringHelper.isNullorEmpty(req.getComponentDefect())){
           if(req.getComponentDefect().contains("%") || req.getComponentDefect().contains("_")){
               cr.add(Restrictions.like("componentDefect", req.getComponentDefect()));
           }else{
               cr.add(Restrictions.eq("componentDefect", req.getComponentDefect()));
           }
        }
        if(!StringHelper.isNullorEmpty(req.getAssembly())){
           if(req.getAssembly().contains("%") || req.getAssembly().contains("_")){
               cr.add(Restrictions.like("assembly", req.getAssembly()));
           }else{
               cr.add(Restrictions.eq("assembly", req.getAssembly()));
           }
        }
        if(!StringHelper.isNullorEmpty(req.getOperErrorDefect())){
           if(req.getOperErrorDefect().contains("%") || req.getOperErrorDefect().contains("_")){
               cr.add(Restrictions.like("operErrorDefect", req.getOperErrorDefect()));
           }else{
               cr.add(Restrictions.eq("operErrorDefect", req.getOperErrorDefect()));
           }
        }
        return (List<GDefectCodes>) cr.list();
    }
}
