// LINT_TAG 9DB99CC0052C9E2DA0AC1839205D9F3B810E73B05194C07D31362CD9D19FF804
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AmAuditToProc;
import com.tiptech.tipqadatamodel.domain.CaTypeProcessCdRel;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.domain.IpRecordToProc;
import com.tiptech.tipqadatamodel.util.EnumTypes.MODULE_NAME;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Anand
 */
@Repository(value = "GProcessCodesDAO")
@Transactional
public class GProcessCodesDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
     public List<GProcessCodes>  getCaProcessCodes (List<String> businessUnitList, String caType, String useCaToProcess){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GProcessCodes.class);
        if(useCaToProcess.equalsIgnoreCase("T")){
            DetachedCriteria detachedCr = DetachedCriteria.forClass(CaTypeProcessCdRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnitList));
            detachedCr.add(Restrictions.eq("caType", caType));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("processCode")));
            cr.add(Subqueries.propertyIn("processCode", detachedCr));
        }
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("appliesToCa", "T"));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("processCode"));
        List<GProcessCodes> CaProcessCodes = cr.list();   
        return CaProcessCodes;
      }
     
      public List<GProcessCodes> getProcessCodesForNc (List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GProcessCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("appliesToNcCreate", "T"));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("processCode"));
        List<GProcessCodes> processCodes = cr.list();   
        return processCodes;
      }
    
    public List<GProcessCodes> getProcessCodesForSr (List<String> businessUnitList){
      Session session = sessionFactory.getCurrentSession();
      Criteria cr = session.createCriteria(GProcessCodes.class);
      cr.add(Restrictions.in("businessUnit", businessUnitList));
      cr.add(Restrictions.eq("appliesToSr", "T"));
      cr.add(Restrictions.eq("RStatus", "A"));
      cr.addOrder(Order.asc("processCode"));
      List<GProcessCodes> processCodes = cr.list();   
      return processCodes;
    }
    
    public List<GProcessCodes> getProcessCodesForAM (List<String> businessUnitList){
      Session session = sessionFactory.getCurrentSession();
      Criteria cr = session.createCriteria(GProcessCodes.class);
      cr.add(Restrictions.in("businessUnit", businessUnitList));
      cr.add(Restrictions.eq("appliesToAm", "T"));
      cr.addOrder(Order.asc("processCode"));
      List<GProcessCodes> processCodes = cr.list();   
      return processCodes;
    }
    
    public GProcessCodes getProcessCode(String processCode, List<String> businessUnitList, MODULE_NAME moduleName, boolean isNcIdent){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GProcessCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("processCode", processCode));
        if( moduleName != null ) {
            switch (moduleName) {
                case AM:
                    cr.add(Restrictions.eq("appliesToAm", "T"));
                    break;
                case CA:
                    cr.add(Restrictions.eq("appliesToCa", "T"));
                    break;
                case IP:
                    cr.add(Restrictions.eq("appliesToIp", "T"));
                    break;
                case NC:
                    if (isNcIdent) {
                        cr.add(Restrictions.eq("appliesToNcIdent", "T"));
                    } else {
                        cr.add(Restrictions.eq("appliesToCreate", "T"));
                    }
                    break;
                default:    
                    break;                
            }
        }
        GProcessCodes gProcessCode = (GProcessCodes) cr.uniqueResult();   
        return gProcessCode;
    }
    
    
    public boolean isProcessCodeInList(String amsn, String processCode, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AmAuditToProc.class);
        cr.add(Restrictions.eq("amsn", amsn));
        cr.add(Restrictions.eq("processCode", processCode));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<AmAuditToProc> processCodes = cr.list();
        return processCodes.size()>0? true : false;
        
    }
    
    public List<GProcessCodes> getProcessCodesBasedOnModule(String processCode, String description, List<String> businessUnitList, String screenOrModule, String specification, String specificationRevision, String categoryCode, String internalSpecification, String internalSpecificationRevision){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GProcessCodes.class);
        if(!isNullorEmpty(processCode)){
            if(processCode.contains("_") || processCode.contains("%"))
            {
                cr.add(Restrictions.like("processCode", processCode));
            }
            else{
                cr.add(Restrictions.eq("processCode", processCode));
            }

        }
        if(!isNullorEmpty(description)){
            if(description.contains("_") || description.contains("%"))
            {
                cr.add(Restrictions.like("processDesc", description));
            }
            else{
                cr.add(Restrictions.eq("processDesc", description));
            }
        }
        
        if(!isNullorEmpty(specification)){
            if(specification.contains("_") || specification.contains("%"))
            {
                cr.add(Restrictions.like("processSpec", specification));
            }
            else{
                cr.add(Restrictions.eq("processSpec", specification));
            }
        }
        
        if(!isNullorEmpty(specificationRevision)){
            if(specificationRevision.contains("_") || specificationRevision.contains("%"))
            {
                cr.add(Restrictions.like("processSRev", specificationRevision));
            }
            else{
                cr.add(Restrictions.eq("processSRev", specificationRevision));
            }
        }
        
        if(!isNullorEmpty(categoryCode)){
            if(categoryCode.contains("_") || categoryCode.contains("%"))
            {
                cr.add(Restrictions.like("processCategory", categoryCode));
            }
            else{
                cr.add(Restrictions.eq("processCategory", categoryCode));
            }
        }
        
        if(!isNullorEmpty(internalSpecification)){
            if(internalSpecification.contains("_") || internalSpecification.contains("%"))
            {
                cr.add(Restrictions.like("processIntS", internalSpecification));
            }
            else{
                cr.add(Restrictions.eq("processIntS", internalSpecification));
            }
        }
        
        if(!isNullorEmpty(internalSpecificationRevision)){
            if(internalSpecificationRevision.contains("_") || internalSpecificationRevision.contains("%"))
            {
                cr.add(Restrictions.like("processIntSRev", internalSpecificationRevision));
            }
            else{
                cr.add(Restrictions.eq("processIntSRev", internalSpecificationRevision));
            }
        }
        

        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        if(!isNullorEmpty(screenOrModule)){//added because it did not seem required for processToCommonRelation
            if("AM".equals(screenOrModule)){
                cr.add(Restrictions.eq("appliesToAm", "T"));
            }
            else if("CA".equals(screenOrModule)){
                cr.add(Restrictions.eq("appliesToCa", "T"));
            }
            else if("IP".equals(screenOrModule)){
                cr.add(Restrictions.eq("appliesToIp", "T"));
            }
            else if("SR".equals(screenOrModule)){
                cr.add(Restrictions.eq("appliesToSr", "T"));
            }
            else if("NC_IDENTIFICATION".equals(screenOrModule)){
                cr.add(Restrictions.eq("appliesToNcIdent", "T"));
            }
            else if("NC_CREATE_PRE_DISP".equals("screenOrModule")){
                cr.add(Restrictions.eq("appliesToNcCreate", "T"));
            }
        }
        cr.addOrder(Order.asc("processCode"));
        List<GProcessCodes> processCodes = cr.list();   
        return processCodes;
    }
    
    public List<GProcessCodes> getAutoFillingInspectionProcessCodes(String partNumber, String operationCode, List<String> businessUnitList){
        List<GProcessCodes> response = null;
        StringBuilder sb = new StringBuilder(256);
        
        sb.append("SELECT G_PROCESS_CODES.* FROM G_PN_TO_OPERATION LEFT JOIN G_PROCESS_CODES\n" +
                    " ON G_PROCESS_CODES.PROCESS_CODE = G_PN_TO_OPERATION.PROCESS_CODE\n" +
                    " WHERE G_PN_TO_OPERATION.PART_NUMBER = :partNumber \n" +
                    " AND G_PN_TO_OPERATION.OPERATION_CODE = :operationCode \n" +
                    " AND G_PN_TO_OPERATION.BUSINESS_UNIT IN ( :businessUnitList ) \n" +
                    " AND G_PN_TO_OPERATION.PROCESS_DEFAULT = 'T' \n");

        Session session = sessionFactory.getCurrentSession();
        
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity(GProcessCodes.class);

        query.setParameter( "partNumber", partNumber );
        query.setParameter( "operationCode", operationCode );
        query.setParameterList( "businessUnitList", businessUnitList );
        
        response = query.list();
        Collections.sort(response, new Comparator() {
            @Override
            public int compare(Object o1, Object o2) {
                assert (o1 != null && o1 instanceof GProcessCodes) : "Unsupported Comparison";
                assert (o2 != null && o2 instanceof GProcessCodes) : "Unsupported Comparison";
                GProcessCodes obj1 = (GProcessCodes) o1;
                GProcessCodes obj2 = (GProcessCodes) o2;
                return obj1.getProcessCode().compareTo(obj2.getProcessCode());
            }
        });
        return response;
    }
    
    public List<IpRecordToProc> getIpRecordToProcessCode(Long ipsn){
        List<IpRecordToProc> response = null;
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpRecordToProc.class);
        cr.add(Restrictions.eq("ipsn", ipsn));
        response = cr.list(); 
        return response;
    }
    
    public List<GProcessCodes> getProcessCodeList(
            String processCode,
            String processDesc,
            String appliesToAm,
            String appliesToCa,
            String appliesToIp,
            String appliesToNcCreate,
            String appliesToNcIdent,
            String appliesToSr,
            String customerApproval,
            String processCategory,
            String processIntS,
            String processIntSRev,
            String processSRev,
            String processSpec,
            String specialProcess,
            String rStatus,
            List<String> businessUnits){
        
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GProcessCodes.class);
        
        if(!isNullorEmpty(rStatus)){
            cr.add(Restrictions.eq("RStatus", rStatus));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!isNullorEmpty(processCode)){
            if(processCode.contains("%") || processCode.contains("_")){
                cr.add(Restrictions.like("processCode", processCode));
            }else{
                cr.add(Restrictions.eq("processCode", processCode));
            }
        }
        
        if(!isNullorEmpty(processDesc)){
            if(processDesc.contains("%") || processDesc.contains("_")){
                cr.add(Restrictions.like("processDesc", processDesc));
            }else{
                cr.add(Restrictions.eq("processDesc", processDesc));
            }
        }
        
        if(!isNullorEmpty(customerApproval)){
            if(customerApproval.contains("%") || customerApproval.contains("_")){
                cr.add(Restrictions.like("customerApproval", customerApproval));
            }else{
                cr.add(Restrictions.eq("customerApproval", customerApproval));
            }
        }
        
        if(!isNullorEmpty(processCategory)){
            if(processCategory.contains("%") || processCategory.contains("_")){
                cr.add(Restrictions.like("processCategory", processCategory));
            }else{
                cr.add(Restrictions.eq("processCategory", processCategory));
            }
        }
        
        if(!isNullorEmpty(processIntS)){
            if(processIntS.contains("%") || processIntS.contains("_")){
                cr.add(Restrictions.like("processIntS", processIntS));
            }else{
                cr.add(Restrictions.eq("processIntS", processIntS));
            }
        }
        
        if(!isNullorEmpty(processIntSRev)){
            if(processIntSRev.contains("%") || processIntSRev.contains("_")){
                cr.add(Restrictions.like("processIntSRev", processIntSRev));
            }else{
                cr.add(Restrictions.eq("processIntSRev", processIntSRev));
            }
        }
        
        if(!isNullorEmpty(processSRev)){
            if(processSRev.contains("%") || processSRev.contains("_")){
                cr.add(Restrictions.like("processSRev", processSRev));
            }else{
                cr.add(Restrictions.eq("processSRev", processSRev));
            }
        }
        
        if(!isNullorEmpty(processSpec)){
            if(processSpec.contains("%") || processSpec.contains("_")){
                cr.add(Restrictions.like("processSpec", processSpec));
            }else{
                cr.add(Restrictions.eq("processSpec", processSpec));
            }
        }
        if(!isNullorEmpty(specialProcess)){
            if(specialProcess.contains("%") || specialProcess.contains("_")){
                cr.add(Restrictions.like("specialProcess", specialProcess));
            }else{
                cr.add(Restrictions.eq("specialProcess", specialProcess));
            }
        }
        
        if(!isNullorEmpty(appliesToAm)){
            cr.add(Restrictions.eq("appliesToAm", appliesToAm));
        }
        if(!isNullorEmpty(appliesToCa)){
            cr.add(Restrictions.eq("appliesToCa", appliesToCa));
        }
        if(!isNullorEmpty(appliesToIp)){
            cr.add(Restrictions.eq("appliesToIp", appliesToIp));
        }
        if(!isNullorEmpty(appliesToNcCreate)){
            cr.add(Restrictions.eq("appliesToNcCreate", appliesToNcCreate));
        }
        if(!isNullorEmpty(appliesToNcIdent)){
            cr.add(Restrictions.eq("appliesToNcIdent", appliesToNcIdent));
        }
        if(!isNullorEmpty(appliesToSr)){
            cr.add(Restrictions.eq("appliesToSr", appliesToSr));
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));

        List<GProcessCodes> response = cr.list();
        return response;
    }
    
    public GProcessCodes getProcess(String processCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GProcessCodes.class);
        cr.add(Restrictions.eq("processCode", processCode));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        return (GProcessCodes) cr.uniqueResult();
    }
    
    public void updateSaveProcessCode(GProcessCodes processCode, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                processCode.setRStatus("A");
                session.save(processCode);
            }
            else{
                session.update(processCode);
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

    public boolean deleteObject(Object object) {
        Transaction tx = null;
        boolean success = true;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.delete(object);
            tx.commit();
            success = true;
        } catch (Exception e) {
            tx.rollback();
            success = false;
            throw e;
        } finally {
            session.close();
        }
        return success;
    }

    public List<GProcessCodes> getGProcessCodesList(List<String> processCodesList, List<String> businessUnitList, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "processCode", processCodesList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (!isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        return queryList(GProcessCodes.class, conditions);
    }
}
