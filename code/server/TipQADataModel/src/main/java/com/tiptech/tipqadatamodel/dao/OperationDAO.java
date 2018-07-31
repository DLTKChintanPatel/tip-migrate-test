package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GOperationExt;
import com.tiptech.tipqadatamodel.domain.GOperationHist;
import com.tiptech.tipqadatamodel.domain.GOperationToSkill;
import com.tiptech.tipqadatamodel.domain.GOperationToSnDefect;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.dto.OperationSkillRelationDTO;
import com.tiptech.tipqadatamodel.dto.OperationSkillRelationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationDefectRelationDTO;
import com.tiptech.tipqadatamodel.dto.OperationDefectRelationListResponseDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import java.util.stream.Collectors;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Disjunction;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rjw
 */
@Repository(value = "OperationDAO")
@Transactional
public class OperationDAO extends BaseDAO {
    
    @Autowired
    CustomElementDAO customElementDao;

    public GOperation getOperation(String operationCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GOperation.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("operationCode", operationCode));
        cr.add(Restrictions.eq("RStatus", "A"));
        GOperation gOp = (GOperation) cr.uniqueResult();
        //grab and add any extension parameters (or default the value) to GOperation
        if(gOp != null){
            GOperationExt ext = getOperationCodeExtension(gOp);
            gOp.setReqSfeWitness(ext != null ? ext.getReqSfeWitness() : "N" );
        }
        return gOp;
    }

    public List<GOperation> getOperationCodes(OperationCodeQueryRequestDTO request, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GOperation.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
                
        if(!isNullorEmpty(request.getOperationCode())){
            if(request.getOperationCode().contains("%") || request.getOperationCode().contains("_")){
                cr.add(Restrictions.like("operationCode", request.getOperationCode()));
            }
            else{
                cr.add(Restrictions.eq("operationCode", request.getOperationCode()));
            }
        }
        
        if(!isNullorEmpty(request.getOperationDesc())){
            if(request.getOperationDesc().contains("%") || request.getOperationDesc().contains("_")){
                cr.add(Restrictions.like("operationDesc", request.getOperationDesc()));
            }
            else{
                cr.add(Restrictions.eq("operationDesc", request.getOperationDesc()));
            }
        }
        
        if(!isNullorEmpty(request.getrStatus())){
            cr.add(Restrictions.eq("RStatus", request.getrStatus()));
        }
        
        if(!isNullorEmpty(request.getRouteCode())){
            if(request.getRouteCode().contains("%") || request.getRouteCode().contains("_")){
                cr.add(Restrictions.like("routeCode", request.getRouteCode()));
            }
            else{
                cr.add(Restrictions.eq("routeCode", request.getRouteCode()));
            }
        }
        
        if(!isNullorEmpty(request.getLaunchExternalType())){
            cr.add(Restrictions.eq("launchExternalType", request.getLaunchExternalType()));
        }
        
        
        if(!isNullorEmpty(request.getOpControlFromHost())){
            cr.add(Restrictions.eq("opControlFromHost", request.getOpControlFromHost()));
        }

        if(!isNullorEmpty(request.getOpControlInspection())){
            cr.add(Restrictions.eq("opControlInspection", request.getOpControlInspection()));
        }
        
        if(!isNullorEmpty(request.getOpControlManufacturing())){
            cr.add(Restrictions.eq("opControlManufacturing", request.getOpControlManufacturing()));
        }
        
        if(!isNullorEmpty(request.getOpControlOsp())){
            cr.add(Restrictions.eq("opControlOsp", request.getOpControlOsp()));
        }
        
        if(!isNullorEmpty(request.getReworkStep())){
            cr.add(Restrictions.eq("reworkStep", request.getReworkStep()));
        }
        
        if(!isNullorEmpty(request.getUseForFaiProcessing())){
            cr.add(Restrictions.eq("useForFaiProcessing", request.getUseForFaiProcessing()));
        }
        
        Disjunction appliesToOr = Restrictions.disjunction();
        int cnt = 0;
          
        if(!isNullorEmpty(request.getAppliesToIp())){
            appliesToOr.add(Restrictions.eq("appliesToIp", request.getAppliesToIp()));
            cnt++;
        }
        
        if(!isNullorEmpty(request.getAppliesToRouting())){
            appliesToOr.add(Restrictions.eq("appliesToRouting", request.getAppliesToRouting()));
            cnt++;
        }
        
        if(!isNullorEmpty(request.getAppliesToNc())){
            appliesToOr.add(Restrictions.eq("appliesToNc", request.getAppliesToNc()));
            cnt++;
        }
        
        if(!isNullorEmpty(request.getAppliesToSpc())){
            appliesToOr.add(Restrictions.eq("appliesToSpc", request.getAppliesToSpc()));
            cnt++;
        }
        
        if ( cnt > 0 ) {
            cr.add(appliesToOr);
        }
//
//        if ("T".equals(request.getUseFactoryToOperation())) {
//            DetachedCriteria detachedCr = DetachedCriteria.forClass(GFactoryOperationRel.class);
//            detachedCr.add(Restrictions.in("businessUnit", businessUnitList));
//            detachedCr.add(Restrictions.eq("factoryCode", request.getFactory()));
//            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("operationCode")));
//            cr.add(Subqueries.propertyIn("operationCode", detachedCr));            
//        }
        
        List<GOperation> operations = cr.list();
        return operations;     
    }
    private GOperationExt getOperationCodeExtension(GOperation operation){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GOperationExt.class);
        
        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(GOperationExt.class);
        Projection proj = Projections.max("revision");
        maxRevisionQuery.add(Restrictions.eq("businessUnit", operation.getBusinessUnit()));
        maxRevisionQuery.add(Restrictions.le("operationCode", operation.getOperationCode()));
        maxRevisionQuery.setProjection(proj);

        cr.add(Restrictions.eq("businessUnit", operation.getBusinessUnit()));
        cr.add(Restrictions.eq("operationCode", operation.getOperationCode()));
        cr.add(Subqueries.propertyEq("revision", maxRevisionQuery));
        GOperationExt result = (GOperationExt) cr.uniqueResult();
        return result;
    }
    
    /**
     * @author aef
     * method to get gOperation web extension criteria for opCode queryBuilder
     * 
     * @param request query builder opCode Request
     * @param businessUnitList
     * @return list of extension criteria
     */
    private List<GOperationExt> getOperationCodeExtensionList(OperationCodeQueryRequestDTO request, List<String> businessUnitList){
        
        
        List<GOperationExt> extensionList = new ArrayList<GOperationExt>();
        
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT A.*\n"
                    + "FROM G_OPERATION_EXT A\n"
                + "INNER JOIN(\n"
                    + "SELECT OPERATION_CODE\n"
                    + ",BUSINESS_UNIT\n"
                    + ",MAX(REVISION) AS REVISION\n"
                + "FROM G_OPERATION_EXT B\n"
                + "GROUP BY B.OPERATION_CODE, B.BUSINESS_UNIT) C\n"
                + "ON A.OPERATION_CODE = C.OPERATION_CODE AND A.BUSINESS_UNIT = C.BUSINESS_UNIT and A.REVISION = C.REVISION\n"
                + "AND A.BUSINESS_UNIT IN (:businessUnitList)");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString()).addEntity(GOperationExt.class);
        query.setParameterList("businessUnitList", businessUnitList);
        extensionList = query.list();

        return extensionList;
    }
    
    public OperationCodeQueryResponseDTO getOperationCodeQueryResult(OperationCodeQueryRequestDTO request, List<String> businessUnitList){
        OperationCodeQueryResponseDTO response = new OperationCodeQueryResponseDTO();
        List<GOperation> operations = getOperationCodes(request, businessUnitList);
        List<GOperationExt> extensions = getOperationCodeExtensionList(request, businessUnitList);
        for(GOperation gOp : operations){
            for(GOperationExt ext : extensions){
                if(ext.getOperationCode().equals(gOp.getOperationCode())
                   && ext.getBusinessUnit().equals(gOp.getBusinessUnit())){
                   //set extension parameters
                   gOp.setReqSfeWitness(ext.getReqSfeWitness());
                   break;
                }
            }
            //set any null extension parameters to default values
            if(isNullorEmpty(gOp.getReqSfeWitness())){
                gOp.setReqSfeWitness("N");
            }
        }
        List<Long> operationPkList = operations.stream().map(GOperation::getGOperationPk).collect(Collectors.toList());
        List<GUiCustomRecords> customRecords = new ArrayList<>();
        if(!operationPkList.isEmpty()){
            customRecords = customElementDao.getCustomRecordsByList(operationPkList);
        }
//        List<GOperation> respOperations = new ArrayList<>();
        for(GOperation gOperation : operations){
            for(GUiCustomRecords customRecord : customRecords){
                if(customRecord.getModuleFk() == gOperation.getGOperationPk() && "T".equals(customRecord.getEnableCustomDataCapture())){
                    gOperation.setCustomDataCaptureEnabled("T");
                } 
            }
            if(StringHelper.isNullorEmpty(gOperation.getCustomDataCaptureEnabled())) {
                gOperation.setCustomDataCaptureEnabled("F");
            }
        }
        
        if(!isNullorEmpty(request.getCustomDataCaptureEnabled())){//remove any that do not have the right custom data capture status
            for(Iterator<GOperation> iterator = operations.iterator(); iterator.hasNext(); ){            
                GOperation currentGOp = iterator.next();
                if(!currentGOp.getCustomDataCaptureEnabled().equals(request.getCustomDataCaptureEnabled())){
                    iterator.remove();
                }
            }
        }
        
        if(!isNullorEmpty(request.getReqSfeWitness())){//remove any that do not have the right extension parameters
            for(Iterator<GOperation> iterator = operations.iterator(); iterator.hasNext(); ){            
                GOperation currentGOp = iterator.next();
                if(!currentGOp.getReqSfeWitness().equals(request.getReqSfeWitness())){
                    iterator.remove();
                }
            }
        }
        
        response.setOperationCodeList(operations);        
        return response;    
    }
    
    public OperationSkillRelationListResponseDTO getOperationSkillRelationList(String operationCode, List<String> businessUnitList){
        
        OperationSkillRelationListResponseDTO  response = new OperationSkillRelationListResponseDTO();
        List<OperationSkillRelationDTO> gOpRelList = new ArrayList();
        
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT G_OPERATION_TO_SKILL.OPERATION_CODE OPERATION_CODE,\n"
                       + "G_OPERATION_TO_SKILL.SKILL_LEVEL SKILL_LEVEL,\n"
                       + "G_OPERATION_TO_SKILL.BUSINESS_UNIT BUSINESS_UNIT,\n"
                       + "G_OPERATION_TO_SKILL.G_OPERATION_TO_SKILL_PK G_OPERATION_TO_SKILL_PK,\n"
                       + "G_INSP_SKILL_LEVEL.SKILL_DESC SKILL_DESC \n");
        sb.append(" FROM G_OPERATION_TO_SKILL \n");
        sb.append("LEFT JOIN G_INSP_SKILL_LEVEL \n");
        sb.append("ON G_OPERATION_TO_SKILL.SKILL_LEVEL = G_INSP_SKILL_LEVEL.SKILL_LEVEL \n");
        sb.append("AND G_INSP_SKILL_LEVEL.BUSINESS_UNIT IN (:businessUnitList) \n");
        sb.append("WHERE G_OPERATION_TO_SKILL.OPERATION_CODE = :operationCode \n" ) ;            
        sb.append("AND G_OPERATION_TO_SKILL.BUSINESS_UNIT IN (:businessUnitList) \n");
        sb.append("ORDER BY OPERATION_CODE\n");
                
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("operationCode", operationCode);
        query.setParameterList("businessUnitList", businessUnitList);
        List<Object[]> results = query.list();        
        for(Object[] result : results){            
            OperationSkillRelationDTO temp = new OperationSkillRelationDTO();
            GOperationToSkill skill = new GOperationToSkill();
            skill.setOperationCode((String)result[0]);
            skill.setSkillLevel((String)result[1]);
            skill.setBusinessUnit((String)result[2]);
            skill.setGOperationToSkillPk(((BigDecimal)result[3]).longValue());
            
            temp.setgOperationToSkill(skill);
            temp.setSkillDesc((String)result[4]);
            gOpRelList.add(temp);
        }
        response.setGOpSkillRelationList(gOpRelList);
        
        return response;    
    }
    public OperationDefectRelationListResponseDTO getOperationDefectRelationList(String operationCode,List<String>businessUnitList)
    {
        OperationDefectRelationListResponseDTO  response = new OperationDefectRelationListResponseDTO();
        List<OperationDefectRelationDTO> gOpRelList = new ArrayList();
        
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT G_OPERATION_TO_SN_DEFECT.G_OPERATION_TO_SN_DEFECT_PK G_OPERATION_TO_SN_DEFECT_PK,\n"
                    +"G_OPERATION_TO_SN_DEFECT.OPERATION_CODE OPERATION_CODE,\n"
                    +"G_OPERATION_TO_SN_DEFECT.DEFECTCODE DEFECTCODE,\n"
                    +"G_OPERATION_TO_SN_DEFECT.BUSINESS_UNIT BUSINESS_UNIT,\n"
                    +"G_DEFECT_CODES.DEF_LONG_DESC DEF_LONG_DESC\n");        
        sb.append("FROM G_OPERATION_TO_SN_DEFECT\n");
        sb.append("LEFT JOIN G_DEFECT_CODES\n");
        sb.append("ON G_OPERATION_TO_SN_DEFECT.DEFECTCODE = G_DEFECT_CODES.DEFECT_CODE\n");
        sb.append("AND G_DEFECT_CODES.BUSINESS_UNIT IN (:businessUnitList)\n");
        sb.append("WHERE G_OPERATION_TO_SN_DEFECT.OPERATION_CODE = :operationCode \n");
        sb.append("AND G_OPERATION_TO_SN_DEFECT.BUSINESS_UNIT IN (:businessUnitList) \n");
        sb.append("ORDER BY OPERATION_CODE\n");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("operationCode", operationCode);
        query.setParameterList("businessUnitList", businessUnitList);
        List<Object[]> results = query.list();        
        for(Object[] result : results){        
            OperationDefectRelationDTO temp = new OperationDefectRelationDTO();
            GOperationToSnDefect defect = new GOperationToSnDefect();
            defect.setGOperationToSnDefectPk(((BigDecimal)result[0]).longValue());
            defect.setOperationCode((String)result[1]);
            defect.setDefectCode((String)result[2]);
            defect.setBusinessUnit((String)result[3]);
            
            temp.setgOperationDefect(defect);
            temp.setDefectCodeDesc((String)result[4]);
            
            gOpRelList.add(temp);
        }
        response.setDefectRelationList(gOpRelList);
        return response;
    }
    
    public List<GOperationHist> getOperationCodeAuditTrail(String operationCode, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GOperationHist.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("operationCode", operationCode));
        List<GOperationHist> resultList = cr.list();
        return resultList;
    }
    
    public Boolean saveOrUpdateOperationCode(GOperation operationRecord, boolean isNew) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            GOperationHist gOperationHist = new GOperationHist();
            BeanUtils.copyProperties(operationRecord, gOperationHist);
            
            GOperationExt extensionProperties = new GOperationExt(operationRecord.getOperationCode(), operationRecord.getBusinessUnit(), operationRecord.getRevision(), operationRecord.getReqSfeWitness());
            
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            if(isNew){
                session.save(operationRecord);
            }
            else{
                session.update(operationRecord);
            }
            session.saveOrUpdate(extensionProperties);//changed to saveOrUpdate to handle sql exception where operation is not updating in revision
            session.save(gOperationHist);
            tx.commit(); 
            session.close(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close(); 
            isSuccess = false;
            throw e; 
        } 
        return isSuccess;
    }
    
    public void deleteOpCodeToSkillLevelRecord(GOperationToSkill operationToSkillRecord) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {  
            session.delete(operationToSkillRecord);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }   
    }
    
    public Boolean saveOrUpdateOpCodeToSkill(GOperationToSkill operationToSkillRecord, boolean isNew){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            if(isNew){
                session.save(operationToSkillRecord);
            }
            else{
                session.update(operationToSkillRecord);
            }
            tx.commit(); 
            session.close(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close(); 
            isSuccess = false;
            throw e; 
        } 
        return isSuccess;
    }
    
    public void deleteOpCodeToDefectCodeRecord(GOperationToSnDefect operationToDefectRecord) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {  
            session.delete(operationToDefectRecord);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }   
    }
    
    public Boolean saveOrUpdateOpCodeToDefect(GOperationToSnDefect operationToDefectRecord, boolean isNew){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            if(isNew){
                session.save(operationToDefectRecord);
            }
            else{
                session.update(operationToDefectRecord);
            }
            tx.commit(); 
            session.close(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close(); 
            isSuccess = false;
            throw e; 
        } 
        return isSuccess;
    }
   
}
