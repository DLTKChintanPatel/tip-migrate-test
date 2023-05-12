// LINT_TAG 4EBA575FF5900847260D4AB7BFF3F60D3E896792B7C089F3E0C3F0C6F9183C0D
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
import com.tiptech.tipqadatamodel.dto.ProcessCodeListRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes.MODULE_NAME;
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

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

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

    public GProcessCodes getActiveProcessCode(String processCode, List<String> businessUnitList, MODULE_NAME moduleName){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "processCode", processCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        if( moduleName != null ) {
            switch (moduleName) {
                case CA:
                    conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCa", "T"));
                    break;
                case AM:
                    conditions.add(new QueryCondition(ConditionType.EQ, "appliesToAm", "T"));
                    break;
                default:
                    break;
            }
        }
        return querySingle(GProcessCodes.class, conditions);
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

    public List<GProcessCodes> getProcessCodeListForSaveUpdate( String  processCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GProcessCodes.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        if(!isNullorEmpty(processCode)){
            cr.add(Restrictions.like("processCode", processCode));
        }
        List<GProcessCodes> gProcessCodeList = cr.list();
        return gProcessCodeList;
    }
    
    public List<GProcessCodes> getProcessCodeList( ProcessCodeListRequestDTO request, List<String> businessUnits){
        
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GProcessCodes.class);
        
        if(!isNullorEmpty(request.getrStatus())){
            cr.add(Restrictions.eq("RStatus", request.getrStatus()));
        }else{
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        
        if(!isNullorEmpty(request.getProcessCode())){
            if(request.getProcessCode().contains("%") || request.getProcessCode().contains("_")){
                cr.add(Restrictions.like("processCode", request.getProcessCode()));
            }else{
                cr.add(Restrictions.eq("processCode", request.getProcessCode()));
            }
        }
        
        if(!isNullorEmpty(request.getProcessDesc())){
            if(request.getProcessDesc().contains("%") || request.getProcessDesc().contains("_")){
                cr.add(Restrictions.like("processDesc", request.getProcessDesc()));
            }else{
                cr.add(Restrictions.eq("processDesc", request.getProcessDesc()));
            }
        }
        
        if(!isNullorEmpty(request.getCustomerApproval())){
            if(request.getCustomerApproval().contains("%") || request.getCustomerApproval().contains("_")){
                cr.add(Restrictions.like("customerApproval", request.getCustomerApproval()));
            }else{
                cr.add(Restrictions.eq("customerApproval", request.getCustomerApproval()));
            }
        }
        
        if(!isNullorEmpty(request.getProcessCategory())){
            if(request.getProcessCategory().contains("%") || request.getProcessCategory().contains("_")){
                cr.add(Restrictions.like("processCategory", request.getProcessCategory()));
            }else{
                cr.add(Restrictions.eq("processCategory", request.getProcessCategory()));
            }
        }
        
        if(!isNullorEmpty(request.getProcessIntS())){
            if(request.getProcessIntS().contains("%") || request.getProcessIntS().contains("_")){
                cr.add(Restrictions.like("processIntS", request.getProcessIntS()));
            }else{
                cr.add(Restrictions.eq("processIntS", request.getProcessIntS()));
            }
        }
        
        if(!isNullorEmpty(request.getProcessIntSRev())){
            if(request.getProcessIntSRev().contains("%") || request.getProcessIntSRev().contains("_")){
                cr.add(Restrictions.like("processIntSRev", request.getProcessIntSRev()));
            }else{
                cr.add(Restrictions.eq("processIntSRev", request.getProcessIntSRev()));
            }
        }
        
        if(!isNullorEmpty(request.getProcessSRev())){
            if(request.getProcessSRev().contains("%") || request.getProcessSRev().contains("_")){
                cr.add(Restrictions.like("processSRev", request.getProcessSRev()));
            }else{
                cr.add(Restrictions.eq("processSRev", request.getProcessSRev()));
            }
        }
        
        if(!isNullorEmpty(request.getProcessSpec())){
            if(request.getProcessSpec().contains("%") || request.getProcessSpec().contains("_")){
                cr.add(Restrictions.like("processSpec", request.getProcessSpec()));
            }else{
                cr.add(Restrictions.eq("processSpec", request.getProcessSpec()));
            }
        }
        if(!isNullorEmpty(request.getSpecialProcess())){
            if(request.getSpecialProcess().contains("%") || request.getSpecialProcess().contains("_")){
                cr.add(Restrictions.like("specialProcess", request.getSpecialProcess()));
            }else{
                cr.add(Restrictions.eq("specialProcess", request.getSpecialProcess()));
            }
        }
        
        if(!isNullorEmpty(request.getAppliesToAm())){
            cr.add(Restrictions.eq("appliesToAm", request.getAppliesToAm()));
        }
        if(!isNullorEmpty(request.getAppliesToCa())){
            cr.add(Restrictions.eq("appliesToCa", request.getAppliesToCa()));
        }
        if(!isNullorEmpty(request.getAppliesToIp())){
            cr.add(Restrictions.eq("appliesToIp", request.getAppliesToIp()));
        }
        if(!isNullorEmpty(request.getAppliesToNcCreate())){
            cr.add(Restrictions.eq("appliesToNcCreate", request.getAppliesToNcCreate()));
        }
        if(!isNullorEmpty(request.getAppliesToNcIdent())){
            cr.add(Restrictions.eq("appliesToNcIdent", request.getAppliesToNcIdent()));
        }
        if(!isNullorEmpty(request.getAppliesToSr())){
            cr.add(Restrictions.eq("appliesToSr", request.getAppliesToSr()));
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

    public GProcessCodes getGProcessCode(String processCode, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "processCode", processCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(GProcessCodes.class, conditions);
    } 
}
