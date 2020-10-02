// LINT_TAG 4B00250FE69F283A69AB249476382664C49C175DE88D5A651F142233CC1C3A3A
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AuditTrailDAO;
import com.tiptech.tipqadatamodel.domain.AmRecordHist;
import com.tiptech.tipqadatamodel.domain.AmResultHist;
import com.tiptech.tipqadatamodel.domain.CaAppr;
import com.tiptech.tipqadatamodel.domain.CaSuprecPopDetailAudit;
import com.tiptech.tipqadatamodel.domain.CaSuprecPopHeaderAudit;
import com.tiptech.tipqadatamodel.domain.CaTaskPlanHist;
import com.tiptech.tipqadatamodel.domain.CalineCaCoHist;
import com.tiptech.tipqadatamodel.domain.CalineClsHist;
import com.tiptech.tipqadatamodel.domain.CalineDHist;
import com.tiptech.tipqadatamodel.domain.ChCcaAudit;
import com.tiptech.tipqadatamodel.domain.ChClosureAudit;
import com.tiptech.tipqadatamodel.domain.ChComplaintAudit;
import com.tiptech.tipqadatamodel.domain.ChComplaintStdAudit;
import com.tiptech.tipqadatamodel.domain.ChEvaluationAudit;
import com.tiptech.tipqadatamodel.domain.ChEvaluationStdAudit;
import com.tiptech.tipqadatamodel.domain.ChIdentificationAudit;
import com.tiptech.tipqadatamodel.domain.ChProductAudit;
import com.tiptech.tipqadatamodel.domain.ChProductStdAudit;
import com.tiptech.tipqadatamodel.domain.CorrectHist;
import com.tiptech.tipqadatamodel.domain.DmAppr;
import com.tiptech.tipqadatamodel.domain.DmChildDocsHist;
import com.tiptech.tipqadatamodel.domain.DmDocumentHist;
import com.tiptech.tipqadatamodel.domain.GtCalResultHist;
import com.tiptech.tipqadatamodel.domain.GtMasterHist;
import com.tiptech.tipqadatamodel.domain.GtStdUsedHist;
import com.tiptech.tipqadatamodel.domain.GtTstStationHst;
import com.tiptech.tipqadatamodel.domain.IpFirstReceiptAudit;
import com.tiptech.tipqadatamodel.domain.IpRecordAudit;
import com.tiptech.tipqadatamodel.domain.IpResultAudit;
import com.tiptech.tipqadatamodel.domain.NcAppr;
import com.tiptech.tipqadatamodel.domain.NcHoldRelHist;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanHist;
import com.tiptech.tipqadatamodel.domain.NclineCHist;
import com.tiptech.tipqadatamodel.domain.NclineClsHist;
import com.tiptech.tipqadatamodel.domain.NclineDHist;
import com.tiptech.tipqadatamodel.domain.NclineHist;
import com.tiptech.tipqadatamodel.domain.NonconformHist;
import com.tiptech.tipqadatamodel.domain.RiFirstArticleAudit;
import com.tiptech.tipqadatamodel.domain.RiRecordAudit;
import com.tiptech.tipqadatamodel.domain.RiResultAudit;
import com.tiptech.tipqadatamodel.domain.RiSrcResultAudit;
import com.tiptech.tipqadatamodel.domain.RiTransactHist;
import com.tiptech.tipqadatamodel.domain.TcmInventoryHist;
import com.tiptech.tipqadatamodel.domain.TcmInventoryRequalification;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.AuditTrailColumnDTO;
import com.tiptech.tipqaservices.dto.AuditTrailMemoAttachDTO;
import com.tiptech.tipqaservices.dto.AuditTrailRecordDTO;
import com.tiptech.tipqaservices.dto.AuditTrailResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.lang.reflect.Field;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service(value = "AuditTrailService")
@Scope("singleton")
public class AuditTrailService {

    @Autowired
    private AuditTrailDAO auditTrailDao;

    private Map<String, Map<Class, String>> auditTrailTableByModule = new HashMap<>();
    private Map<String, ArrayList<AuditTrailMemoAttachDTO>> auditTrailMemoAttachByTable = new HashMap<>();

    private void addMemoAttach(String tableName, String caption, String memoMtsn, String attachmentGrp) {
        AuditTrailMemoAttachDTO am = new AuditTrailMemoAttachDTO(caption, memoMtsn, attachmentGrp);

        ArrayList tempList;
        if (auditTrailMemoAttachByTable.containsKey(tableName)) {
            tempList = auditTrailMemoAttachByTable.get(tableName);
            if(tempList == null) {
               tempList = new ArrayList();
            }
            tempList.add(am);  
        } else {
            tempList = new ArrayList();
            tempList.add(am);               
        }
         auditTrailMemoAttachByTable.put(tableName, tempList);
    }

    public AuditTrailService(){
        //Corrective action audit trail config
        Map caHistTables = new LinkedHashMap();
        caHistTables.put(CorrectHist.class, "casn");
        addMemoAttach(CorrectHist.class.getSimpleName(), "FOLLOW_UP_COMMENTS", "followupMtsn", "attachGrpFlw");
        addMemoAttach(CorrectHist.class.getSimpleName(), "EFFECTIVENESS_COMMENTS", "effectMtsn", "effectAttachmentGrp");
        addMemoAttach(CorrectHist.class.getSimpleName(), "APPROVAL_COMMENTS", "approvalMtsn", "attachGrpAppr");
        caHistTables.put(CalineDHist.class, "casn");
        addMemoAttach(CalineDHist.class.getSimpleName(), "DISCREPANCY_DESCRIPTION", "discrepMtsn", "attachmentGrp");
        addMemoAttach(CalineDHist.class.getSimpleName(), "ERA_COMMENTS", "eraMtsn", "eraAttachmentGrp");
        addMemoAttach(CalineDHist.class.getSimpleName(), "CONTAINMENT_COMMENTS", "containMtsn", "containAttachmentGrp");
        addMemoAttach(CalineDHist.class.getSimpleName(), "RISK_ASSESSMENT_COMMENTS", "riskMtsn", "riskAttachmentGrp");
        caHistTables.put(CalineCaCoHist.class, "casn");
        addMemoAttach(CalineCaCoHist.class.getSimpleName(), "ROOT_CAUSE_ANALYSIS", "causeMtsn", "attachGrpCause");
        addMemoAttach(CalineCaCoHist.class.getSimpleName(), "CORRECTIVE_ACTION_DESCRIPTION", "correctMtsn", "attachGrpCa");
        addMemoAttach(CalineCaCoHist.class.getSimpleName(), "PREVENTIVE_ACTION_DESCRIPTION", "preventMtsn", "attachGrpPa");
        caHistTables.put(CaAppr.class, "casn");
//        caHistTables.put(CaFollowupHist.class, "casn");
        caHistTables.put(CaTaskPlanHist.class, "casn");
        addMemoAttach(CaTaskPlanHist.class.getSimpleName(), "CA_PA_DESCRIPTION", "taskPlanMtsn", "attachGrpTaskPlan");
        addMemoAttach(CaTaskPlanHist.class.getSimpleName(), "FOLLOW_UP_COMMENTS", "followupMtsn", "attachGrpFollowup");
        caHistTables.put(CalineClsHist.class, "casn");
        addMemoAttach(CalineClsHist.class.getSimpleName(), "CLOSURE_COMMENTS", "closureMtsn", "attachmentGrp");
        auditTrailTableByModule.put(EnumTypes.MODULE_NAME.CA.toString(), caHistTables);
        
        //Corrective action audit trail config
        Map caSuprecHistTables = new LinkedHashMap();
        caSuprecHistTables.put(CaSuprecPopHeaderAudit.class, "casn");
        caSuprecHistTables.put(CaSuprecPopDetailAudit.class, "casn");
        auditTrailTableByModule.put(EnumTypes.MODULE_NAME.CA_SUPREC.toString(), caSuprecHistTables);

        //Nonconformance audit trail config
        Map ncHistTables = new LinkedHashMap();
        ncHistTables.put(NonconformHist.class, "ncsn");        
        addMemoAttach(NonconformHist.class.getSimpleName(), "APPROVAL_COMMENTS", "approvalMtsn", "attachGrpAppr");
        ncHistTables.put(NclineHist.class, "ncsn");
        addMemoAttach(NclineHist.class.getSimpleName(), "NONCONFORMANCE_DESCRIPTION", "nclineMtsn", "attachmentGrp");
        addMemoAttach(NclineHist.class.getSimpleName(), "INVESTIGATION", "investigationMtsn", "attachmentGrpInvestigation");
        ncHistTables.put(NclineDHist.class, "ncsn");
        addMemoAttach(NclineDHist.class.getSimpleName(), "DISPOSITION_INSTRUCTIONS", "dispMtsn", "attachmentGrp");
        addMemoAttach(NclineDHist.class.getSimpleName(), "INVESTIGATION", "investigationMtsn", "attachmentGrpInvestigation");
        ncHistTables.put(NclineCHist.class, "ncsn");
        addMemoAttach(NclineCHist.class.getSimpleName(), "CORRECTIVE_ACTION_DESCRIPTION", "correctMtsn", "attachGrpCa");
        addMemoAttach(NclineCHist.class.getSimpleName(), "CAUSE_DESCRIPTION", "causeMtsn", "attachGrpCause");
        ncHistTables.put(NcTaskPlanHist.class, "ncsn");
        addMemoAttach(NcTaskPlanHist.class.getSimpleName(), "DISPOSITION_TASK_INSTRUCTIONS", "taskPlanMtsn", "attachGrpTaskPlan");
        addMemoAttach(NcTaskPlanHist.class.getSimpleName(), "RESULTS", "resultMtsn", "attachGrpResult");
        ncHistTables.put(NcAppr.class, "ncsn");
        ncHistTables.put(NclineClsHist.class, "ncsn");
        addMemoAttach(NclineClsHist.class.getSimpleName(), "CLOSURE_COMMENTS", "closeMtsn", "attachmentGrp");
        ncHistTables.put(NcHoldRelHist.class, "ncsn");
        auditTrailTableByModule.put(EnumTypes.MODULE_NAME.NC.toString(), ncHistTables);
        
        //Nonconformance audit trail config
        Map chHistTable = new LinkedHashMap();
        chHistTable.put(ChIdentificationAudit.class, "chsn");
        addMemoAttach(ChIdentificationAudit.class.getSimpleName(), "COMMENTS", "approvalMtsn", "attachGrpAppr");
        chHistTable.put(ChProductAudit.class, "chsn");  
        addMemoAttach(ChProductAudit.class.getSimpleName(), "COMMENTS", "productMtsn", "attachmentGrp");
        chHistTable.put(ChProductStdAudit.class, "chsn");
        chHistTable.put(ChComplaintAudit.class, "chsn");  
        addMemoAttach(ChComplaintAudit.class.getSimpleName(), "EVENT_PROBLEM_DESCRIPTION", "eventProbMtsn", "attachmentGrp");
        chHistTable.put(ChComplaintStdAudit.class, "chsn");
        chHistTable.put(ChEvaluationAudit.class, "chsn");
        addMemoAttach(ChEvaluationAudit.class.getSimpleName(), "COMMENTS", "evaluationMtsn", "attachmentGrp");
        chHistTable.put(ChEvaluationStdAudit.class, "chsn");
        chHistTable.put(ChCcaAudit.class, "chsn");
        addMemoAttach(ChCcaAudit.class.getSimpleName(), "CAUSE_DESCRIPTION", "causeMtsn", "attachGrpCause");
        addMemoAttach(ChCcaAudit.class.getSimpleName(), "CORRECTIVE_ACTION_DESCRIPTION", "correctMtsn", "attachGrpCorr");
        addMemoAttach(ChCcaAudit.class.getSimpleName(), "PREVENTIVE_ACTION_DESCRIPTION", "preventMtsn", "attachGrpPrev");
        chHistTable.put(ChClosureAudit.class, "chsn");
        addMemoAttach(ChClosureAudit.class.getSimpleName(), "CLS_COMMENTS", "closeMtsn", "attachmentGrp");
        auditTrailTableByModule.put(EnumTypes.MODULE_NAME.CH.toString(), chHistTable);

        //AM audit trail config
        Map amHistTables = new LinkedHashMap();
        amHistTables.put(AmRecordHist.class, "amsn");
        amHistTables.put(AmResultHist.class, "amsn");
        auditTrailTableByModule.put(EnumTypes.MODULE_NAME.AM.toString(), amHistTables);

        //Source Inspection audit trail config
        Map siHistTables = new LinkedHashMap();
        siHistTables.put(RiRecordAudit.class, "risn");
        siHistTables.put(RiResultAudit.class, "risn");
        siHistTables.put(RiSrcResultAudit.class, "srcsn");
        siHistTables.put(RiTransactHist.class, "receiverNum");
        auditTrailTableByModule.put(EnumTypes.MODULE_NAME.RI.toString(), siHistTables);

        //IP Inspection audit trail config
        Map ipHistTables = new LinkedHashMap();
        ipHistTables.put(IpRecordAudit.class, "ipsn");
        ipHistTables.put(IpResultAudit.class, "ipsn");
        auditTrailTableByModule.put(EnumTypes.MODULE_NAME.IP.toString(), ipHistTables);
        
        //IP FAI audit trail config
        Map faiHistTables = new LinkedHashMap();
        faiHistTables.put( IpFirstReceiptAudit.class, "ipFirstRecptId" );
        auditTrailTableByModule.put(EnumTypes.MODULE_NAME.FAI.toString(), faiHistTables);
		
        //RI FAI audit trail config
        Map riFaiHistTables = new LinkedHashMap();
        riFaiHistTables.put( RiFirstArticleAudit.class, "riFirstArticleId" );
        auditTrailTableByModule.put(EnumTypes.MODULE_NAME.RI_FAI.toString(), riFaiHistTables);
        
        //DM  audit trail config
        Map dmChildDocsHistTables = new LinkedHashMap();
        dmChildDocsHistTables.put( DmDocumentHist.class, "dmsn" );
        addMemoAttach(DmDocumentHist.class.getSimpleName(), "RELEASE_COMMENTS", "relMtsn", "attachGrpRel");
        addMemoAttach(DmDocumentHist.class.getSimpleName(), "EVALUATION_COMMENTS", "evalMtsn", "attachGrpEval");
        addMemoAttach(DmDocumentHist.class.getSimpleName(), "APPROVAL_COMMENTS", "approvalMtsn", "attachGrpAppr");
        dmChildDocsHistTables.put(DmAppr.class, "dmsn");
        dmChildDocsHistTables.put( DmChildDocsHist.class, "dmsn" );
        auditTrailTableByModule.put(EnumTypes.MODULE_NAME.DM.toString(), dmChildDocsHistTables);
        
        // GT audit trail config
        Map gtTstStationHistTables = new LinkedHashMap();
        gtTstStationHistTables.put( GtTstStationHst.class, "toolNum" );
        gtTstStationHistTables.put( GtStdUsedHist.class, "toolNum" );
        gtTstStationHistTables.put( GtMasterHist.class, "toolNum" );
        auditTrailTableByModule.put(EnumTypes.MODULE_NAME.GT_MASTER.toString(), gtTstStationHistTables);
        
        // GT Audit Trail
        Map gtToolCritHistTables = new LinkedHashMap();
        gtToolCritHistTables.put( GtCalResultHist.class, "gtCalResultPk" );
        addMemoAttach(GtCalResultHist.class.getSimpleName(), "RESULTS", "calResultMtsn", "resultAttachmentGrp");
        auditTrailTableByModule.put("GT_CAL_RESULT", gtToolCritHistTables);
        
        //TCM audit trail config
        Map tcmInventoryHistTables = new LinkedHashMap();
        tcmInventoryHistTables.put(TcmInventoryHist.class, "tcmInventoryPk");
        addMemoAttach(TcmInventoryHist.class.getSimpleName(), "COMMENTS", "commentMtsn", "attachmentGrp");
        tcmInventoryHistTables.put(TcmInventoryRequalification.class, "tcmInventoryPk");
        addMemoAttach(TcmInventoryRequalification.class.getSimpleName(), "REQUALIFICATION_COMMENTS", "commentMtsn", "attachmentGrp");
        auditTrailTableByModule.put(EnumTypes.MODULE_NAME.TCM.toString(), tcmInventoryHistTables);
    }

    public AuditTrailResponseDTO getAuditTrailRecords(String moduleParam, String moduleName, String businessUnit) throws Exception{

        AuditTrailResponseDTO response = new AuditTrailResponseDTO();
        List<AuditTrailRecordDTO> records = new ArrayList<>();
        /**Get all table names for given module
        For each table
              1) =>Create AuditTrailRecord.java
              2) =>Fill table name
              3) =>Fill List<AuditTrailColumnDTO> columnNames
              4) =>Fill List<Object> rowData;
              5) =>Fill List<AuditTrailMemoAttachDTO> memoAttachments
         Add List<AuditTralRecord> in 	AuditTrailResponseDTO object
        **/
        Map<Class,String> auditTrailTables = auditTrailTableByModule.get(moduleName);

        if(StringHelper.isNullorEmpty(moduleParam) || auditTrailTables == null || auditTrailTables.isEmpty() || StringHelper.isNullorEmpty(businessUnit)){
            response.setMessage("REQUEST_PARAMS_INVALID");
            return response;
        }

        for(Class classType : auditTrailTables.keySet()){
            //1
            AuditTrailRecordDTO auditTrailRecord = new AuditTrailRecordDTO();
            //2
            auditTrailRecord.setTableName(classType.getSimpleName());
            //3
            List<Field> allFields = getAllFields(new ArrayList(), classType);
            List<AuditTrailColumnDTO> columnNames = new ArrayList<>();
            String fieldName = null;
            for (Field field : allFields) {
                fieldName = field.getName();
                if (fieldName != null && !fieldName.toUpperCase().endsWith("PK") && (classType != CaAppr.class || "apprRejectReason".equals(fieldName))) {
                    AuditTrailColumnDTO dataField = new AuditTrailColumnDTO();
                    dataField.setDataField(field.getName());
                    columnNames.add(dataField);
                }
            }
            auditTrailRecord.setColumnNames(columnNames);
            //4
            Map<String, Object> criteria = new HashMap<>();
            
            if(auditTrailTables.get(classType).equals("toolNum")){
                criteria.put(auditTrailTables.get(classType), moduleParam);
            }else if(auditTrailTables.get(classType).equals("receiverNum")){
                //Exclusive for one case only
                //Other way of doing the same is to do join with main table of the module
                long moduleSn = Long.parseLong(moduleParam);
                criteria.put(auditTrailTables.get(classType), "SRC"+String.valueOf(moduleSn));
            }else{
                //For rest cases
                long moduleSn = Long.parseLong(moduleParam);
                criteria.put(auditTrailTables.get(classType), moduleSn);
            }

            List<Object> rowData = auditTrailDao.getAuditTrail(classType, criteria, businessUnit);
            auditTrailRecord.setRowData(rowData);
            //5
            auditTrailRecord.setMemoAttachments(getAllMemoAttach(classType.getSimpleName()));
            
            //Do not display audit trail if no data
//            if(!rowData.isEmpty()){
                records.add(auditTrailRecord);
//            }
        }
        response.setAuditTrailRecords(records);
        return response;
    }

    private static List<Field> getAllFields(List<Field> fields, Class<?> type) {
        fields.addAll(Arrays.asList(type.getDeclaredFields()));

        if (type.getSuperclass() != null) {
            fields = getAllFields(fields, type.getSuperclass());
        }
        return fields;
    }
    
    private List<AuditTrailMemoAttachDTO> getAllMemoAttach(String tableName) {        
        ArrayList tempList = null;
        if (auditTrailMemoAttachByTable.containsKey(tableName)) {
            tempList = auditTrailMemoAttachByTable.get(tableName);
        }
        
        if(tempList == null) {
            tempList = new ArrayList();
        }
        return tempList;        
    }
    

}
