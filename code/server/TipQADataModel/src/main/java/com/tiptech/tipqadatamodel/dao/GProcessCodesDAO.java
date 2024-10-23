// LINT_TAG 4EBA575FF5900847260D4AB7BFF3F60D3E896792B7C089F3E0C3F0C6F9183C0D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AmAuditToProc;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.domain.IpRecordToProc;
import com.tiptech.tipqadatamodel.dto.ProcessCodeListRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes.MODULE_NAME;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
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
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" SELECT G_PROCESS_CODES.* \n");
        sql.append("FROM G_PROCESS_CODES \n");
        sql.append("WHERE \n");
        if(useCaToProcess.equalsIgnoreCase("T")){
            sql.append("PROCESS_CODE IN \n");
            sql.append("( \n");
            sql.append("SELECT PROCESS_CODE \n");
            sql.append("FROM CA_TYPE_PROCESS_CD_REL \n");
            sql.append("WHERE BUSINESS_UNIT IN :businessUnitList \n");
            sql.append("AND CA_TYPE = :caType \n");
            sql.append("GROUP BY PROCESS_CODE \n");
            sql.append(") \n");
            sql.append("AND \n");
        }
         sql.append("BUSINESS_UNIT IN :businessUnitList \n");
         sql.append("AND APPLIES_TO_CA = :appliesToCa \n");
         sql.append("AND R_STATUS = :rStatus \n");
         sql.append("ORDER BY PROCESS_CODE ASC \n");
         NativeQuery query = session.createNativeQuery(sql.toString());
         query.setParameterList("businessUnitList", businessUnitList);
         query.setParameter("appliesToCa", "T");
         query.setParameter("rStatus", "A");
         if(useCaToProcess.equalsIgnoreCase("T")) {
             query.setParameter("caType", caType);
         }
         query.addEntity(GProcessCodes.class);
         List<GProcessCodes> CaProcessCodes = query.list();
        return CaProcessCodes;
      }

      public List<GProcessCodes> getProcessCodesForNc (List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "appliesToNcCreate", "T"));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "processCode"));
        List<GProcessCodes> processCodes = queryList(GProcessCodes.class, conditions, orderConditions, session);
        return processCodes;
      }

    public List<GProcessCodes> getProcessCodesForSr (List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "appliesToSr", "T"));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "processCode"));
        List<GProcessCodes> processCodes = queryList(GProcessCodes.class, conditions, orderConditions, session);
      return processCodes;
    }

    public List<GProcessCodes> getProcessCodesForAM (List<String> businessUnitList){
      Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "appliesToAm", "T"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "processCode"));
        List<GProcessCodes> processCodes = queryList(GProcessCodes.class, conditions, orderConditions, session);
      return processCodes;
    }

    public GProcessCodes getProcessCode(String processCode, List<String> businessUnitList, MODULE_NAME moduleName, boolean isNcIdent){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "processCode", processCode));
        if( moduleName != null ) {
            switch (moduleName) {
                case AM:
                    conditions.add(new QueryCondition(ConditionType.EQ, "appliesToAm", "T"));
                    break;
                case CA:
                    conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCa", "T"));
                    break;
                case IP:
                    conditions.add(new QueryCondition(ConditionType.EQ, "appliesToIp", "T"));
                    break;
                case NC:
                    if (isNcIdent) {
                        conditions.add(new QueryCondition(ConditionType.EQ, "appliesToNcIdent", "T"));
                    } else {
                        conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCreate", "T"));
                    }
                    break;
                default:
                    break;
            }
        }
        List<GProcessCodes> gProcessCodesList = queryList(GProcessCodes.class, conditions, session);
        if (gProcessCodesList.isEmpty()) {
            return null;
        }
        return gProcessCodesList.get(0);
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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "amsn", amsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "processCode", processCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<AmAuditToProc> processCodes = queryList(AmAuditToProc.class, conditions, session);
        return processCodes.size()>0? true : false;

    }

    public List<GProcessCodes> getProcessCodesBasedOnModule(String processCode, String description, List<String> businessUnitList, String screenOrModule, String specification, String specificationRevision, String categoryCode, String internalSpecification, String internalSpecificationRevision){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        if(!isNullorEmpty(processCode)){
            if(processCode.contains("_") || processCode.contains("%"))
            {
                conditions.add(new QueryCondition(ConditionType.LIKE, "processCode", processCode));
            }
            else{
                conditions.add(new QueryCondition(ConditionType.EQ, "processCode", processCode));
            }

        }
        if(!isNullorEmpty(description)){
            if(description.contains("_") || description.contains("%"))
            {
                conditions.add(new QueryCondition(ConditionType.LIKE, "processDesc", description));
            }
            else{
                conditions.add(new QueryCondition(ConditionType.EQ, "processDesc", description));
            }
        }

        if(!isNullorEmpty(specification)){
            if(specification.contains("_") || specification.contains("%"))
            {
                conditions.add(new QueryCondition(ConditionType.LIKE, "processSpec", specification));
            }
            else{
                conditions.add(new QueryCondition(ConditionType.EQ, "processSpec", specification));
            }
        }

        if(!isNullorEmpty(specificationRevision)){
            if(specificationRevision.contains("_") || specificationRevision.contains("%"))
            {
                conditions.add(new QueryCondition(ConditionType.LIKE, "processSRev", specificationRevision));
            }
            else{
                conditions.add(new QueryCondition(ConditionType.EQ, "processSRev", specificationRevision));
            }
        }

        if(!isNullorEmpty(categoryCode)){
            if(categoryCode.contains("_") || categoryCode.contains("%"))
            {
                conditions.add(new QueryCondition(ConditionType.LIKE, "processCategory", categoryCode));
            }
            else{
                conditions.add(new QueryCondition(ConditionType.EQ, "processCategory", categoryCode));
            }
        }

        if(!isNullorEmpty(internalSpecification)){
            if(internalSpecification.contains("_") || internalSpecification.contains("%"))
            {
                conditions.add(new QueryCondition(ConditionType.LIKE, "processIntS", internalSpecification));
            }
            else{
                conditions.add(new QueryCondition(ConditionType.EQ, "processIntS", internalSpecification));
            }
        }

        if(!isNullorEmpty(internalSpecificationRevision)){
            if(internalSpecificationRevision.contains("_") || internalSpecificationRevision.contains("%"))
            {
                conditions.add(new QueryCondition(ConditionType.LIKE, "processIntSRev", internalSpecificationRevision));
            }
            else{
                conditions.add(new QueryCondition(ConditionType.EQ, "processIntSRev", internalSpecificationRevision));
            }
        }


        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        if(!isNullorEmpty(screenOrModule)){//added because it did not seem required for processToCommonRelation
            if("AM".equals(screenOrModule)){
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToAm", "T"));
            }
            else if("CA".equals(screenOrModule)){
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCa", "T"));
            }
            else if("IP".equals(screenOrModule)){
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToIp", "T"));
            }
            else if("SR".equals(screenOrModule)){
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToSr", "T"));
            }
            else if("NC_IDENTIFICATION".equals(screenOrModule)){
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToNcIdent", "T"));
            }
            else if("NC_CREATE_PRE_DISP".equals("screenOrModule")){
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToNcCreate", "T"));
            }
        }
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "processCode"));
        List<GProcessCodes> processCodes = queryList(GProcessCodes.class, conditions, orderConditions, session);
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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ipsn", ipsn));
        response = queryList(IpRecordToProc.class, conditions, session);
        return response;
    }

    public List<GProcessCodes> getProcessCodeListForSaveUpdate( String  processCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        if(!isNullorEmpty(processCode)){
            conditions.add(new QueryCondition(ConditionType.LIKE, "processCode", processCode));
        }
        List<GProcessCodes> gProcessCodeList = queryList(GProcessCodes.class, conditions, session);
        return gProcessCodeList;
    }

    public List<GProcessCodes> getProcessCodeList( ProcessCodeListRequestDTO request, List<String> businessUnits){

        Session session = sessionFactory.getCurrentSession();

        List<QueryCondition> conditions = new ArrayList<>();

        if(!isNullorEmpty(request.getrStatus())){
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", request.getrStatus()));
        }else{
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        }

        if(!isNullorEmpty(request.getProcessCode())){
            if(request.getProcessCode().contains("%") || request.getProcessCode().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "processCode", request.getProcessCode()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "processCode", request.getProcessCode()));
            }
        }

        if(!isNullorEmpty(request.getProcessDesc())){
            if(request.getProcessDesc().contains("%") || request.getProcessDesc().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "processDesc", request.getProcessDesc()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "processDesc", request.getProcessDesc()));
            }
        }

        if(!isNullorEmpty(request.getCustomerApproval())){
            if(request.getCustomerApproval().contains("%") || request.getCustomerApproval().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "customerApproval", request.getCustomerApproval()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "customerApproval", request.getCustomerApproval()));
            }
        }

        if(!isNullorEmpty(request.getProcessCategory())){
            if(request.getProcessCategory().contains("%") || request.getProcessCategory().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "processCategory", request.getProcessCategory()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "processCategory", request.getProcessCategory()));
            }
        }

        if(!isNullorEmpty(request.getProcessIntS())){
            if(request.getProcessIntS().contains("%") || request.getProcessIntS().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "processIntS", request.getProcessIntS()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "processIntS", request.getProcessIntS()));
            }
        }

        if(!isNullorEmpty(request.getProcessIntSRev())){
            if(request.getProcessIntSRev().contains("%") || request.getProcessIntSRev().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "processIntSRev", request.getProcessIntSRev()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "processIntSRev", request.getProcessIntSRev()));
            }
        }

        if(!isNullorEmpty(request.getProcessSRev())){
            if(request.getProcessSRev().contains("%") || request.getProcessSRev().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "processSRev", request.getProcessSRev()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "processSRev", request.getProcessSRev()));
            }
        }

        if(!isNullorEmpty(request.getProcessSpec())){
            if(request.getProcessSpec().contains("%") || request.getProcessSpec().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "processSpec", request.getProcessSpec()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "processSpec", request.getProcessSpec()));
            }
        }
        if(!isNullorEmpty(request.getSpecialProcess())){
            if(request.getSpecialProcess().contains("%") || request.getSpecialProcess().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "specialProcess", request.getSpecialProcess()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "specialProcess", request.getSpecialProcess()));
            }
        }

        if(!isNullorEmpty(request.getAppliesToAm())){
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToAm", request.getAppliesToAm()));
        }
        if(!isNullorEmpty(request.getAppliesToCa())){
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToCa", request.getAppliesToCa()));
        }
        if(!isNullorEmpty(request.getAppliesToIp())){
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToIp", request.getAppliesToIp()));
        }
        if(!isNullorEmpty(request.getAppliesToNcCreate())){
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToNcCreate", request.getAppliesToNcCreate()));
        }
        if(!isNullorEmpty(request.getAppliesToNcIdent())){
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToNcIdent", request.getAppliesToNcIdent()));
        }
        if(!isNullorEmpty(request.getAppliesToSr())){
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToSr", request.getAppliesToSr()));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));

        List<GProcessCodes> response = queryList(GProcessCodes.class, conditions, session);
        return response;
    }

    public GProcessCodes getProcess(String processCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "processCode", processCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        return querySingle(session, GProcessCodes.class, conditions);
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

    public List<GProcessCodes> getGProcessCodes(List<String> businessUnitList, String appliesTo, String rStatus){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, appliesTo, "T"));
        }
        if (!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        List<GProcessCodes> gProcessCodes = queryList(GProcessCodes.class, conditions, session);
        return gProcessCodes;
    }
}
