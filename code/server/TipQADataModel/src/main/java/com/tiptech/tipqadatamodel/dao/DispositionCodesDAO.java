// LINT_TAG A8ECEB5F2463979220A3243F47B3AD67E9B262CAEA16C5085B0CCD67CD0792B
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
        SQLQuery query = session.createSQLQuery(sql.toString());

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
        Criteria cr = session.createCriteria(GDispCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("disCode"));
        List<GDispCodes> gDispositionCodes = cr.list();
        return gDispositionCodes;
    }
    
    public List<NcTypDisCdRel> getNcTypeToDispCodeDataByNcType(List<String> businessUnits, String ncType) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(NcTypDisCdRel.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("ncType", ncType));
        List<NcTypDisCdRel> gDispositionCodes = cr.list();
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
        Criteria check = session.createCriteria(GSecToDisCdRel.class);
        check.setProjection(Projections.distinct(Projections.property("securityGroup")));
        check.add(Restrictions.in("businessUnit", businessUnits));
        check.add(Restrictions.in("securityGroup", securityGroups));
        List<GSecToDisCdRel> gSecToDisCdRelCheck = check.list();

        if (gSecToDisCdRelCheck.size() == securityGroups.size() || "T".equals(gBusinessUnit.getForceDefectCodeBySecgroup())) {
            Criteria crit = session.createCriteria(GSecToDisCdRel.class);
            crit.add(Restrictions.in("businessUnit", businessUnits));
            crit.add(Restrictions.in("securityGroup", securityGroups));
            List<GSecToDisCdRel> gSecToDisCdRelRecords = crit.list();

            gSecToDisCdRelRecords.forEach((temp) -> {
                dispCodesBasedOnSecurity.add(temp.getDisCode());
            });
        }

        Criteria cr = session.createCriteria(GDispCodes.class);
        if (useNcToDisRel != null && useNcToDisRel.equalsIgnoreCase("T")){
            DetachedCriteria detachedCr = DetachedCriteria.forClass(NcTypDisCdRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnits));
            detachedCr.add(Restrictions.eq("ncType", ncType));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("disCode")));
            cr.add(Subqueries.propertyIn("disCode", detachedCr));
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("disCode"));
        List<GDispCodes> defectCodeForNc = cr.list();

        //If ForceDefectCodeBySecgroup is F then use GSecToDisCdRel only if it's not empty
        //If ForceDefectCodeBySecgroup is T then force use of GSecToDisCdRel. It doesn't matter if it empty or not
        if ((!dispCodesBasedOnSecurity.isEmpty() && "F".equals(gBusinessUnit.getForceDefectCodeBySecgroup())) || "T".equals(gBusinessUnit.getForceDefectCodeBySecgroup())) {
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
        Criteria cr = session.createCriteria(GDispCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.in("disCode", disCode));
        cr.add(Restrictions.eq("RStatus", "A"));
        GDispCodes gDispositionCode = (GDispCodes) cr.uniqueResult();
        return gDispositionCode;
    }

    public GDispCodes getDisposition(String disCode, List<String> businessUnit) {
        return getDisposition(disCode, businessUnit, sessionFactory.getCurrentSession());
    }
    
    public GDispCodes getDisposition(String disCode, List<String> businessUnit,Session session) {
        Criteria cr = session.createCriteria(GDispCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnit));
        cr.add(Restrictions.eq("disCode", disCode));
        cr.add(Restrictions.eq("RStatus", "A"));
        GDispCodes gDispositionCode = (GDispCodes) cr.uniqueResult();
        return gDispositionCode;
    }
    
    public List<GDispCodes> getDispositionCodeList(List<String> businessUnits, List<String> mrpList) {
        return getDispositionCodeList(sessionFactory.getCurrentSession(), businessUnits, mrpList);
    }

    public List<GDispCodes> getDispositionCodeList(Session session, List<String> businessUnits, List<String> mrpList) {
        Criteria cr = session.createCriteria( GDispCodes.class );
        cr.add( Restrictions.in( "businessUnit", businessUnits ) );
        cr.add( Restrictions.eq( "RStatus", "A" ) );
        cr.add( Restrictions.in( "mrpDisCode", mrpList ) );
        cr.addOrder(Order.asc("disCode"));
        List<GDispCodes> dispositionCodeList = cr.list();
        return dispositionCodeList;
    }
    
    public List<GDispCodes> getDispositionCodeList(List<String> businessUnits, String disCode, String disLongDesc, String mrpDisCode, String forceFailChain, String forcePopupComplete, String promptForConfigUpdate, String deviceHistoryCheck, String useForRework, String markNoNaAppr, String rStatus){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDispCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        if(!StringHelper.isNullorEmpty(rStatus)){
            cr.add(Restrictions.eq("RStatus", rStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(disCode)){
           if(disCode.contains("%") || disCode.contains("_")){
               cr.add(Restrictions.like("disCode", disCode));
           }else{
               cr.add(Restrictions.eq("disCode", disCode));
           }
        }
        if(!StringHelper.isNullorEmpty(disLongDesc)){
           if(disLongDesc.contains("%") || disLongDesc.contains("_")){
               cr.add(Restrictions.like("disLongDesc", disLongDesc));
           }else{
               cr.add(Restrictions.eq("disLongDesc", disLongDesc));
           }
        }
        if(!StringHelper.isNullorEmpty(mrpDisCode)){
           if(mrpDisCode.contains("%") || mrpDisCode.contains("_")){
               cr.add(Restrictions.like("mrpDisCode", mrpDisCode));
           }else{
               cr.add(Restrictions.eq("mrpDisCode", mrpDisCode));
           }
        }
        if(!StringHelper.isNullorEmpty(forceFailChain)){
           if(forceFailChain.contains("%") || forceFailChain.contains("_")){
               cr.add(Restrictions.like("forceFailChain", forceFailChain));
           }else{
               cr.add(Restrictions.eq("forceFailChain", forceFailChain));
           }
        }
        if(!StringHelper.isNullorEmpty(forcePopupComplete)){
           if(forcePopupComplete.contains("%") || forcePopupComplete.contains("_")){
               cr.add(Restrictions.like("forcePopupComplete", forcePopupComplete));
           }else{
               cr.add(Restrictions.eq("forcePopupComplete", forcePopupComplete));
           }
        }
        if(!StringHelper.isNullorEmpty(promptForConfigUpdate)){
           if(promptForConfigUpdate.contains("%") || promptForConfigUpdate.contains("_")){
               cr.add(Restrictions.like("promptForConfigUpdate", promptForConfigUpdate));
           }else{
               cr.add(Restrictions.eq("promptForConfigUpdate", promptForConfigUpdate));
           }
        }
        if(!StringHelper.isNullorEmpty(deviceHistoryCheck)){
           if(deviceHistoryCheck.contains("%") || deviceHistoryCheck.contains("_")){
               cr.add(Restrictions.like("deviceHistoryCheck", deviceHistoryCheck));
           }else{
               cr.add(Restrictions.eq("deviceHistoryCheck", deviceHistoryCheck));
           }
        }
        if(!StringHelper.isNullorEmpty(useForRework)){
           if(useForRework.contains("%") || useForRework.contains("_")){
               cr.add(Restrictions.like("useForRework", useForRework));
           }else{
               cr.add(Restrictions.eq("useForRework", useForRework));
           }
        }
        if(!StringHelper.isNullorEmpty(markNoNaAppr)){
           if(markNoNaAppr.contains("%") || markNoNaAppr.contains("_")){
               cr.add(Restrictions.like("markNoNaAppr", markNoNaAppr));
           }else{
               cr.add(Restrictions.eq("markNoNaAppr", markNoNaAppr));
           }
        }
        cr.addOrder(Order.asc("disCode"));
        List<GDispCodes> dispositionCodeList = cr.list();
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
}
