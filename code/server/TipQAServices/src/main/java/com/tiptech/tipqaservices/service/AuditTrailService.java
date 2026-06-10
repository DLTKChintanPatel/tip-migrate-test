// LINT_TAG 1F160106738270247F07ACC33AB50FFCB19BA97265FDA33C2C494395EE225FC7
package com.tiptech.tipqaservices.service;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.tiptech.tipqadatamodel.dao.AuditTrailDAO;
import com.tiptech.tipqadatamodel.dao.ChangeManagementDAO;
import com.tiptech.tipqadatamodel.dao.CmTypeDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.ReceivingDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.AmRecordHist;
import com.tiptech.tipqadatamodel.domain.AmResultHist;
import com.tiptech.tipqadatamodel.domain.ApqRecordHist;
import com.tiptech.tipqadatamodel.domain.ApqTaskPlanHist;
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
import com.tiptech.tipqadatamodel.domain.CmEngChngReqRelHist;
import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.domain.CmRecordHist;
import com.tiptech.tipqadatamodel.domain.CmTaskPlanHist;
import com.tiptech.tipqadatamodel.domain.CmTypeHist;
import com.tiptech.tipqadatamodel.domain.CorrectHist;
import com.tiptech.tipqadatamodel.domain.DmAppr;
import com.tiptech.tipqadatamodel.domain.DmChildDocsHist;
import com.tiptech.tipqadatamodel.domain.DmDocumentHist;
import com.tiptech.tipqadatamodel.domain.FmeAppr;
import com.tiptech.tipqadatamodel.domain.FmeRecordHist;
import com.tiptech.tipqadatamodel.domain.FmeTaskPlanHist;
import com.tiptech.tipqadatamodel.domain.GAltItemAudit;
import com.tiptech.tipqadatamodel.domain.GItemMasterHoldAudit;
import com.tiptech.tipqadatamodel.domain.GItemMasterIntControlAudit;
import com.tiptech.tipqadatamodel.domain.GItemMasterRelSegmentAudit;
import com.tiptech.tipqadatamodel.domain.GPnToOperationAudit;
import com.tiptech.tipqadatamodel.domain.GWorkOrdersAudit;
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
import com.tiptech.tipqadatamodel.domain.RskRecordHist;
import com.tiptech.tipqadatamodel.domain.RskTaskPlanHist;
import com.tiptech.tipqadatamodel.domain.TcmInventoryHist;
import com.tiptech.tipqadatamodel.domain.TcmInventoryRequalification;
import com.tiptech.tipqadatamodel.dto.GItemMasterAuditDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.Pair;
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
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "AuditTrailService")
@Scope("singleton")
public class AuditTrailService {

    @Autowired
    private AuditTrailDAO auditTrailDao;

    @Autowired
    private ChangeManagementDAO changeManagementDAO;

    @Autowired
    private CmTypeDAO cmTypeDAO;

    @Autowired
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private ReceivingDAO receivingDAO;

    private Map<String, Map<Class<?>, String>> auditTrailTableByModule = new HashMap<>();
    private Map<String, ArrayList<AuditTrailMemoAttachDTO>> auditTrailMemoAttachByTable = new HashMap<>();
    private Map<String, Map<String, List<String>>> auditTrailTableCompositeKey = new HashMap<>();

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
        addMemoAttach(CaAppr.class.getSimpleName(), "APPR_REJECT_COMMENT_MTSN", "apprRejectCommentMtsn", "");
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
        addMemoAttach(CaSuprecPopHeaderAudit.class.getSimpleName(), "SUMMARY_REMARKS", "summaryMtsn", "summaryAttachmentGrp");
        caSuprecHistTables.put(CaSuprecPopDetailAudit.class, "casn");
        addMemoAttach(CaSuprecPopDetailAudit.class.getSimpleName(), "ITEM_SPECIFIC_REMARKS", "itemMtsn", "itemAttachmentGrp");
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
        
        auditTrailTableCompositeKey.put(NcHoldRelHist.class.getSimpleName(),
                buildCompositeKeyMap("ncHoldRelHistId", Arrays.asList("ncsn","revision", EnumTypes.FIELD_NAME.BUSINESS_UNIT.getValue())));
        auditTrailTableByModule.put(EnumTypes.MODULE_NAME.NC.toString(), ncHistTables);
        
        //Complaint Handling audit trail config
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
        addMemoAttach(RiRecordAudit.class.getSimpleName(), "REVERSAl_CLOSURE_EDIT_COMMENT", "editReversalMtsn", "attachmentGrp");
        addMemoAttach(RiRecordAudit.class.getSimpleName(), "INSPECTOR_REMARKS", "lotResultMtsn", "attachmentGrp");
        siHistTables.put(RiTransactHist.class, "receiverNum");
        siHistTables.put(RiResultAudit.class, "risn");
        addMemoAttach(RiResultAudit.class.getSimpleName(), "RESULT_TEXT", "resultMtsn", "resultAttachmentGrp");
        addMemoAttach(RiSrcResultAudit.class.getSimpleName(), "RESULT_TEXT", "resultMtsn", "resultAttachmentGrp");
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

        //Work Order Audit Trail config
        Map workOrderHistTables = new LinkedHashMap();
        workOrderHistTables.put(GWorkOrdersAudit.class, "workOrder");
        addMemoAttach(GWorkOrdersAudit.class.getSimpleName(), "WORK_ORDER_NOTES", "workOrderNoteMtsn", "attachmentGrp");
        auditTrailTableByModule.put("G", workOrderHistTables);

        // Item Master audit trail config
        Map<Class<?>, String> itemMasterHistTable = new LinkedHashMap<>();
        itemMasterHistTable.put(GItemMasterHoldAudit.class, EnumTypes.FIELD_NAME.PART_NUMBER.getValue());
        addMemoAttach(GItemMasterHoldAudit.class.getSimpleName(), "REASON_FOR_HOLD", "reasonForHoldMtsn", "attachGrpReason");
        itemMasterHistTable.put(GPnToOperationAudit.class, EnumTypes.FIELD_NAME.PART_NUMBER.getValue());
        itemMasterHistTable.put(GAltItemAudit.class, EnumTypes.FIELD_NAME.PART_NUMBER.getValue());
        itemMasterHistTable.put(GItemMasterRelSegmentAudit.class, EnumTypes.FIELD_NAME.PART_NUMBER.getValue());
        itemMasterHistTable.put(GItemMasterIntControlAudit.class, EnumTypes.FIELD_NAME.PART_NUMBER.getValue());
        auditTrailTableByModule.put(EnumTypes.MODULE_NAME.IM.toString(), itemMasterHistTable);
    }
    
    private Map<String, List<String>> buildCompositeKeyMap(String compositeKeyFieldName, List<String> compositKeyFieldList) {
        Map<String, List<String>> compositeKeyMap = new HashMap<>();
        compositeKeyMap.put(compositeKeyFieldName, compositKeyFieldList);
        return compositeKeyMap;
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

        if ("APQ".equals(moduleName)) {
            return getApqAuditTrailRecords(moduleParam, businessUnit);
        }

        if ("RSK".equals(moduleName)) {
            return getRskAuditTrailRecords(moduleParam, businessUnit);
        }

        if ("FME".equals(moduleName)) {
            return getFmeAuditTrailRecords(moduleParam, businessUnit);
        }

        if ("CM".equals(moduleName)) {
            return getCmAuditTrailRecords(moduleParam, businessUnit);
        }

        if (EnumTypes.MODULE_NAME.IM.toString().equals(moduleName)) {
            records = getItemMasterAuditTrailRecords(moduleParam, businessUnit);
        }

        if("WO_OP".equals(moduleName)) {
            List<Pair<Long, Long>> steps = new ArrayList<>();
            JsonParser jsonParser = new JsonParser();
            JsonObject jsonObject = jsonParser.parse(moduleParam).getAsJsonObject();
            JsonArray jsonArray = jsonObject.getAsJsonArray("stepOrderParam");
            Iterator<JsonElement> iterator = jsonArray.iterator();
            while(iterator.hasNext()) {
                JsonObject stepObject = (JsonObject) iterator.next();
                steps.add(new Pair<>(Long.parseLong(stepObject.get("stepOrder").getAsString()), Long.parseLong(stepObject.get("stepOrderSub").getAsString())));
            }
            return getWoOpStepRelAuditTrailRecords(jsonObject.get("workOrder").getAsString(), jsonObject.get( EnumTypes.FIELD_NAME.BUSINESS_UNIT.getValue()).getAsString(), steps);
        }

        Map<Class<?>,String> auditTrailTables = auditTrailTableByModule.get(moduleName);

        if(StringHelper.isNullorEmpty(moduleParam) || auditTrailTables == null || auditTrailTables.isEmpty() || StringHelper.isNullorEmpty(businessUnit)){
            response.setMessage("REQUEST_PARAMS_INVALID");
            return response;
        }

        for(Class classType : auditTrailTables.keySet()){
            if (EnumTypes.MODULE_NAME.RI.toString().equals(moduleName) &&
                (classType.equals(RiResultAudit.class) || classType.equals(RiSrcResultAudit.class))) {
                continue;
            }

            AuditTrailRecordDTO auditTrailRecord = new AuditTrailRecordDTO();
            auditTrailRecord.setTableName(classType.getSimpleName());
            List<Field> allFields = getAllFields(new ArrayList(), classType);
            List<AuditTrailColumnDTO> columnNames = new ArrayList<>();
            String fieldName = null;
            for (Field field : allFields) {
                fieldName = field.getName();
                if (fieldName != null && !fieldName.toUpperCase().endsWith("PK")) {
                    AuditTrailColumnDTO dataField = new AuditTrailColumnDTO();
                    dataField.setDataField(field.getName());
                    columnNames.add(dataField);
                }
            }
            auditTrailRecord.setColumnNames(columnNames);
            Map<String, Object> criteria = new HashMap<>();
            
            if(auditTrailTables.get(classType).equals("toolNum") || EnumTypes.MODULE_NAME.IM.toString().equals(moduleName)){
                criteria.put(auditTrailTables.get(classType), moduleParam);
            }else if(auditTrailTables.get(classType).equals("receiverNum")){
                if(EnumTypes.MODULE_NAME.RI.toString().equals(moduleName)){
                    Integer risn = Integer.valueOf(moduleParam);
                    String receiverNum = receivingDAO.getReceiverNumByRisn(risn, businessUnit);
                    criteria.put(auditTrailTables.get(classType), receiverNum);
                }else{
                    long moduleSn = Long.parseLong(moduleParam);
                    criteria.put(auditTrailTables.get(classType), "SRC"+String.valueOf(moduleSn));
                }
            }else if(auditTrailTables.get(classType).equals("workOrder")) {
                criteria.put(auditTrailTables.get(classType), moduleParam);
                List<String> removedColumns = Arrays.asList(
                        "workOrderNoteMtsn",
                        "RStatus",
                        "attachmentGrp",
                        "approvalMtsn",
                        "attachGrpAppr"
                );
                columnNames = columnNames.stream().
                        filter(columnName -> ((!removedColumns.contains(columnName.getDataField())))).
                        collect(Collectors.toList());
                auditTrailRecord.setColumnNames(columnNames);
            }else{
                long moduleSn = Long.parseLong(moduleParam);
                criteria.put(auditTrailTables.get(classType), moduleSn);
            }

            List<Object> rowData = auditTrailDao.getAuditTrail(classType, criteria, businessUnit,
                    auditTrailTableCompositeKey.get(classType.getSimpleName()));
            if(auditTrailTables.get(classType).equals("workOrder")){
                Collections.sort(rowData, new Comparator<Object>() {
                    public int compare(final Object object1, final Object object2) {
                        return ((GWorkOrdersAudit)object1).getWorkOrderRevision() > (((GWorkOrdersAudit)object2).getWorkOrderRevision()) ? -1 : 1;
                    }}
                );
            }
            auditTrailRecord.setRowData(rowData);
            auditTrailRecord.setMemoAttachments(getAllMemoAttach(classType.getSimpleName()));
            records.add(auditTrailRecord);
        }

        if (EnumTypes.MODULE_NAME.RI.toString().equals(moduleName)) {
            Map<String, Object> inspectionInfo = receivingDAO.getInspectionTypeInfo(Integer.valueOf(moduleParam), businessUnit);
            String inspOrigin = (String) inspectionInfo.get("inspOrigin");
            Long srcsn = (Long) inspectionInfo.get("srcsn");

            Class<?> criteriaAuditClass;
            String criteriaKeyField;
            long criteriaKeyValue;

            if ("S".equals(inspOrigin)) {
                criteriaAuditClass = RiSrcResultAudit.class;
                criteriaKeyField = "srcsn";
                criteriaKeyValue = srcsn != null ? srcsn : 0L;
            } else {
                criteriaAuditClass = RiResultAudit.class;
                criteriaKeyField = "risn";
                criteriaKeyValue = Long.parseLong(moduleParam);
            }

            AuditTrailRecordDTO criteriaAuditRecord = new AuditTrailRecordDTO();
            criteriaAuditRecord.setTableName(criteriaAuditClass.getSimpleName());

            List<String> requiredFields = Arrays.asList(
                "passQty", "failQty", "operationStatus", "defectCode", "isTextRevised", "resultMtsn",
                "revision", "loginId", "revisionDate", "originatingBusinessUnit",
                "resultAttachmentGrp", "instAttachmentGrp", "businessUnit"
            );

            List<AuditTrailColumnDTO> columnNames = new ArrayList<>();
            for (String fieldName : requiredFields) {
                AuditTrailColumnDTO dataField = new AuditTrailColumnDTO();
                dataField.setDataField(fieldName);
                columnNames.add(dataField);
            }
            criteriaAuditRecord.setColumnNames(columnNames);
            
            Map<String, Object> criteria = new HashMap<>();
            criteria.put(criteriaKeyField, criteriaKeyValue);

            @SuppressWarnings("unchecked")
            List<Object> rowData = (List<Object>) auditTrailDao.getAuditTrail(
                criteriaAuditClass,
                criteria,
                businessUnit
            );
            criteriaAuditRecord.setRowData(rowData);
            criteriaAuditRecord.setMemoAttachments(getAllMemoAttach(criteriaAuditClass.getSimpleName()));

            records.add(criteriaAuditRecord);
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

    public AuditTrailResponseDTO getWoOpStepRelAuditTrailRecords(String workOrder, String businessUnit, List<Pair<Long, Long>> steps) throws Exception {
        AuditTrailResponseDTO response = new AuditTrailResponseDTO();
        List<AuditTrailRecordDTO> records = new ArrayList<>();
        Map<String, List<AuditTrailColumnDTO>> woOpStepRelAuditTrailClumns = getWoOpStepRelAuditTrailColumns();
        List<Object> woOpStepRelRecordHist = null;
        AuditTrailRecordDTO auditTrailRecord = new AuditTrailRecordDTO();
        auditTrailRecord.setTableName("STEP_ORDER_STEP_ORDER_SUB_AUDIT_TRAIL");
        auditTrailRecord.setColumnNames(woOpStepRelAuditTrailClumns.get("STEP_ORDER_STEP_ORDER_SUB_AUDIT_TRAIL"));
        if(woOpStepRelRecordHist == null) {
            woOpStepRelRecordHist = getWoOpStepRelAuditTrailRowData(workOrder, businessUnit, steps);
        }
        auditTrailRecord.setRowData(woOpStepRelRecordHist);

        auditTrailRecord.setMemoAttachments(getWoOpStepRelAuditTrailMemoAttachment());
        records.add(auditTrailRecord);
        response.setAuditTrailRecords(records);
        return response;
    }

    private Map<String, List<AuditTrailColumnDTO>> getWoOpStepRelAuditTrailColumns() {
        Map<String, List<AuditTrailColumnDTO>> columnResponse = new HashMap<>();
        List<Field> allFields;
        List<String> allColumns = Arrays.asList(
                "stepOrder",
                "stepOrderDesc",
                "stepOrderSub",
                "operationCode",
                "operationDesc",
                "operationStatus",
                "launchExternalType",
                "qtyAccepted",
                "qtyScrap",
                "qtyNcr",
                "qtyMfg",
                "opControlInspection",
                "opControlManufacturing",
                "opControlOsp",
                "deptCode",
                "workCenter",
                "reworkStep",
                "reworkType",
                "operationHours",
                "altOperation",
                "priorityOverrideType",
                "processCode",
                "toolNum",
                "skillLevel",
                "preventIfPriorIncomplete",
                "opcodeRevision",
                "fromHost",
                "hostMrpType",
                "hostOrganization",
                "hostLastImportDate",
                EnumTypes.FIELD_NAME.BUSINESS_UNIT.getValue(),
                "whoModifiedStep",
                "dateModifiedStep",
                "alternateGrp",
                "operator",
                "goperationHistPk",
                "totalRunHours",
                "mfgPercentageCmplt",
                "stepQty",
                "auditTrailRevision"  // TFS-2434522 JMW-0001.26: Renamed from routeRev to match WoOpStepResultDTO field name; frontend caption mapping expects auditTrailRevision
        );
        List<AuditTrailColumnDTO> columnDtos = allColumns.stream().map(columnName -> {
                    AuditTrailColumnDTO auditTrailColumn = new AuditTrailColumnDTO();
                    auditTrailColumn.setDataField(columnName);
                    return auditTrailColumn;
                }).collect(Collectors.toList());
        columnResponse.put("STEP_ORDER_STEP_ORDER_SUB_AUDIT_TRAIL", columnDtos);
        return columnResponse;
    }

    private List<Object> getWoOpStepRelAuditTrailRowData(String workOrder, String businessUnit, List<Pair<Long, Long>> steps) throws Exception {
        List<Object> rowData = new ArrayList<>();
        for(Pair step : steps) {
            rowData.addAll(workOrderDAO.getWoOpStepRel(workOrder, businessUnit, (long) step.getLeft(), (long) step.getRight()));
        }
        return rowData;
    }

    private List<AuditTrailMemoAttachDTO> getWoOpStepRelAuditTrailMemoAttachment() {
        List<AuditTrailMemoAttachDTO> memoAttachDTO = new ArrayList<>();
        memoAttachDTO.add(new AuditTrailMemoAttachDTO("STEP_ORDER_NOTES", "stepOrderMtsn", "stepOrderAttachmentGrp"));
        return memoAttachDTO;

    }

    public AuditTrailResponseDTO getApqAuditTrailRecords(String apqsn, String businessUnit) throws Exception {
        AuditTrailResponseDTO response = new AuditTrailResponseDTO();
        String[] tableNames = {"ADV_PRODUCT_QUALITY", "PROCESSING", "TASK_PLANNING", "CLOSURE"};
        List<AuditTrailRecordDTO> records = new ArrayList<>();
        Map<String, List<AuditTrailColumnDTO>> apqAuditTrailClumns = getApqAuditTrailColumns();
        List<Object> apqRecordHist = null;
        for (String tableName : tableNames) {
            AuditTrailRecordDTO auditTrailRecord = new AuditTrailRecordDTO();
            auditTrailRecord.setTableName(tableName);
            auditTrailRecord.setColumnNames(apqAuditTrailClumns.get(tableName));
            if(tableName == "TASK_PLANNING") {
                auditTrailRecord.setRowData(getApqAuditTrailRowData(tableName, apqsn, businessUnit));
            } else {
                if(apqRecordHist == null) {
                    apqRecordHist = getApqAuditTrailRowData(tableName, apqsn, businessUnit);
                }
                auditTrailRecord.setRowData(apqRecordHist);
            }

            auditTrailRecord.setMemoAttachments(getApqAuditTrailMemoAttachment(tableName));
            records.add(auditTrailRecord);
        }
        response.setAuditTrailRecords(records);
        return response;
    }

    private Map<String, List<AuditTrailColumnDTO>> getApqAuditTrailColumns() {
        Map<String, List<AuditTrailColumnDTO>> columnResponse = new HashMap<>();
        List<Field> allFields;
        List<String> processingColumns = Arrays.asList(
                "apqsn",
                "dueDate",
                "apqExtension",
                "scheduleStatus",
                "category",
                "owner",
                "processingMtsn",
                "processingAttachGrp",
                "isProcessingTextRevised",
                "isProcessingAttachRevised",
                "riskMtsn",
                "riskAttachmentGrp",
                "riskCompletedBy",
                "riskAssessmentLevel",
                "dateRiskCompleted",
                "riskCompleted",
                "isRiskTextRevised",
                "isRiskAttachmentRevised",
                "taskPlanComplete",
                EnumTypes.FIELD_NAME.WHO_MODIFIED.getValue(),
                EnumTypes.FIELD_NAME.DATE_MODIFIED.getValue()
        );
        List<String> closureColumns = Arrays.asList(
                "apqsn",
                "apqDocumentCompleted",
                "closureMtsn",
                "closureAttachmentGrp",
                "isClosureTextRevised",
                "isClosureAttachmentRevised",
                EnumTypes.FIELD_NAME.WHO_MODIFIED.getValue(),
                EnumTypes.FIELD_NAME.DATE_MODIFIED.getValue()
        );
        List<String> commonColumns = Arrays.asList(
                "apqsn",
                EnumTypes.FIELD_NAME.WHO_MODIFIED.getValue(),
                EnumTypes.FIELD_NAME.DATE_MODIFIED.getValue()
        );

        allFields = getAllFields(new ArrayList(), ApqRecordHist.class);
        List<AuditTrailColumnDTO> columnDtos = allFields.stream().
                filter(item -> (((!processingColumns.contains(item.getName()) && !closureColumns.contains(item.getName()))
                        || commonColumns.contains(item.getName())) && !item.getName().toUpperCase().endsWith("PK"))).
                map(column -> {
                    AuditTrailColumnDTO auditTrailColumn = new AuditTrailColumnDTO();
                    auditTrailColumn.setDataField(column.getName());
                    return auditTrailColumn;
                }).
                collect(Collectors.toList());
        columnResponse.put("ADV_PRODUCT_QUALITY", columnDtos);

        columnDtos = processingColumns.stream().
                map(column -> {
                    AuditTrailColumnDTO auditTrailColumn = new AuditTrailColumnDTO();
                    auditTrailColumn.setDataField(column);
                    return auditTrailColumn;
                }).
                collect(Collectors.toList());
        columnResponse.put("PROCESSING", columnDtos);

        columnDtos = closureColumns.stream().
                map(column -> {
                    AuditTrailColumnDTO auditTrailColumn = new AuditTrailColumnDTO();
                    auditTrailColumn.setDataField(column);
                    return auditTrailColumn;
                }).
                collect(Collectors.toList());
        columnResponse.put("CLOSURE", columnDtos);

        allFields = getAllFields(new ArrayList(), ApqTaskPlanHist.class);
        columnDtos = allFields.stream().
                filter(item -> (!item.getName().toUpperCase().endsWith("PK"))).
                map(column -> {
                    AuditTrailColumnDTO auditTrailColumn = new AuditTrailColumnDTO();
                    auditTrailColumn.setDataField(column.getName());
                    return auditTrailColumn;
                }).
                collect(Collectors.toList());
        columnResponse.put("TASK_PLANNING", columnDtos);

        return columnResponse;
    }

    private List<Object> getApqAuditTrailRowData(String tableName, String apqsn, String businessUnit) throws Exception {
        List<Object> rowData = null;
        Map<String, Object> criteria = new HashMap<>();
        criteria.put("apqsn", Long.parseLong(apqsn));
        switch (tableName) {
            case "ADV_PRODUCT_QUALITY":
            case "PROCESSING":
            case "CLOSURE":
                rowData = auditTrailDao.getAuditTrail((Class)ApqRecordHist.class, criteria, businessUnit);
                break;
            case "TASK_PLANNING":
                rowData = auditTrailDao.getAuditTrail((Class)ApqTaskPlanHist.class, criteria, businessUnit);
                break;
            default:
                break;
        }
        return rowData;
    }

    private List<AuditTrailMemoAttachDTO> getApqAuditTrailMemoAttachment(String tableName) {
        List<AuditTrailMemoAttachDTO> memoAttachDTO = new ArrayList<>();
        switch (tableName) {
            case "ADV_PRODUCT_QUALITY":
                memoAttachDTO.add(new AuditTrailMemoAttachDTO("APPROVALS_COMMENTS", "approvalMtsn", "attachGrpAppr"));
                break;
            case "PROCESSING":
                memoAttachDTO.add(new AuditTrailMemoAttachDTO("PROCESSING_COMMENTS", "processingMtsn", "processingAttachGrp"));
                memoAttachDTO.add(new AuditTrailMemoAttachDTO("RISK_ASSESSMENT_COMMENTS", "riskMtsn", "riskAttachmentGrp"));
                break;
            case "CLOSURE":
                memoAttachDTO.add(new AuditTrailMemoAttachDTO("CLOSURE_COMMENTS", "closureMtsn", "closureAttachmentGrp"));
                break;
            case "TASK_PLANNING":
                memoAttachDTO.add(new AuditTrailMemoAttachDTO("TASK_PLAN_COMMENTS", "taskPlanMtsn", "attachGrpTaskPlan"));
                memoAttachDTO.add(new AuditTrailMemoAttachDTO("RESULTS", "resultMtsn", "attachGrpResult"));
                break;
            default:
                break;
        }
        return memoAttachDTO;
    }

    public AuditTrailResponseDTO getRskAuditTrailRecords(String rsksn, String businessUnit) throws Exception {
        AuditTrailResponseDTO response = new AuditTrailResponseDTO();
        String[] tableNames = {"RISK_MANAGEMENT", "PROCESSING", "TASK_PLANNING", "CLOSURE"};
        List<AuditTrailRecordDTO> records = new ArrayList<>();
        Map<String, List<AuditTrailColumnDTO>> rskAuditTrailColumns = getRskAuditTrailColumns();
        List<Object> rskRecordHist = null;
        for (String tableName : tableNames) {
            AuditTrailRecordDTO auditTrailRecord = new AuditTrailRecordDTO();
            auditTrailRecord.setTableName(tableName);
            auditTrailRecord.setColumnNames(rskAuditTrailColumns.get(tableName));
            if(tableName == "TASK_PLANNING") {
                auditTrailRecord.setRowData(getRskAuditTrailRowData(tableName, rsksn, businessUnit));
            } else {
                if(rskRecordHist == null) {
                    rskRecordHist = getRskAuditTrailRowData(tableName, rsksn, businessUnit);
                }
                auditTrailRecord.setRowData(rskRecordHist);
            }

            auditTrailRecord.setMemoAttachments(getRskAuditTrailMemoAttachment(tableName));
            records.add(auditTrailRecord);
        }
        response.setAuditTrailRecords(records);
        return response;
    }

    private Map<String, List<AuditTrailColumnDTO>> getRskAuditTrailColumns() {
        Map<String, List<AuditTrailColumnDTO>> columnResponse = new HashMap<>();
        List<Field> allFields;
        List<String> processingColumns = Arrays.asList(
                "rsksn",
                "dueDate",
                "rskExtension",
                "scheduleStatus",
                "category",
                "owner",
                "processingMtsn",
                "processingAttachGrp",
                "isProcessingTextRevised",
                "isProcessingAttachRevised",
                "taskPlanComplete",
                EnumTypes.FIELD_NAME.WHO_MODIFIED.getValue(),
                EnumTypes.FIELD_NAME.DATE_MODIFIED.getValue()
        );
        List<String> closureColumns = Arrays.asList(
                "rsksn",
                "rskDocumentCompleted",
                "closureMtsn",
                "closureAttachmentGrp",
                "isClosureTextRevised",
                "isClosureAttachmentRevised",
                EnumTypes.FIELD_NAME.WHO_MODIFIED.getValue(),
                EnumTypes.FIELD_NAME.DATE_MODIFIED.getValue()
        );
        List<String> commonColumns = Arrays.asList(
                "rsksn",
                EnumTypes.FIELD_NAME.WHO_MODIFIED.getValue(),
                EnumTypes.FIELD_NAME.DATE_MODIFIED.getValue()
        );

        allFields = getAllFields(new ArrayList(), RskRecordHist.class);
        List<AuditTrailColumnDTO> columnDtos = allFields.stream().
                filter(item -> (((!processingColumns.contains(item.getName()) && !closureColumns.contains(item.getName()))
                        || commonColumns.contains(item.getName())) && !item.getName().toUpperCase().endsWith("PK"))).
                map(column -> {
                    AuditTrailColumnDTO auditTrailColumn = new AuditTrailColumnDTO();
                    auditTrailColumn.setDataField(column.getName());
                    return auditTrailColumn;
                }).
                collect(Collectors.toList());
        columnResponse.put("RISK_MANAGEMENT", columnDtos);

        columnDtos = processingColumns.stream().
                map(column -> {
                    AuditTrailColumnDTO auditTrailColumn = new AuditTrailColumnDTO();
                    auditTrailColumn.setDataField(column);
                    return auditTrailColumn;
                }).
                collect(Collectors.toList());
        columnResponse.put("PROCESSING", columnDtos);

        columnDtos = closureColumns.stream().
                map(column -> {
                    AuditTrailColumnDTO auditTrailColumn = new AuditTrailColumnDTO();
                    auditTrailColumn.setDataField(column);
                    return auditTrailColumn;
                }).
                collect(Collectors.toList());
        columnResponse.put("CLOSURE", columnDtos);

        allFields = getAllFields(new ArrayList(), RskTaskPlanHist.class);
        columnDtos = allFields.stream().
                filter(item -> (!item.getName().toUpperCase().endsWith("PK"))).
                map(column -> {
                    AuditTrailColumnDTO auditTrailColumn = new AuditTrailColumnDTO();
                    auditTrailColumn.setDataField(column.getName());
                    return auditTrailColumn;
                }).
                collect(Collectors.toList());
        columnResponse.put("TASK_PLANNING", columnDtos);

        return columnResponse;
    }

    private List<Object> getRskAuditTrailRowData(String tableName, String rsksn, String businessUnit) throws Exception {
        List<Object> rowData = null;
        Map<String, Object> criteria = new HashMap<>();
        criteria.put("rsksn", Long.parseLong(rsksn));
        switch (tableName) {
            case "RISK_MANAGEMENT":
            case "PROCESSING":
            case "CLOSURE":
                rowData = auditTrailDao.getAuditTrail((Class)RskRecordHist.class, criteria, businessUnit);
                break;
            case "TASK_PLANNING":
                rowData = auditTrailDao.getAuditTrail((Class)RskTaskPlanHist.class, criteria, businessUnit);
                break;
            default:
                break;
        }
        return rowData;
    }

    private List<AuditTrailMemoAttachDTO> getRskAuditTrailMemoAttachment(String tableName) {
        List<AuditTrailMemoAttachDTO> memoAttachDTO = new ArrayList<>();
        switch (tableName) {
            case "RISK_MANAGEMENT":
                memoAttachDTO.add(new AuditTrailMemoAttachDTO("APPROVALS_COMMENTS", "approvalMtsn", "attachGrpAppr"));
                break;
            case "PROCESSING":
                memoAttachDTO.add(new AuditTrailMemoAttachDTO("PROCESSING_COMMENTS", "processingMtsn", "processingAttachGrp"));
                memoAttachDTO.add(new AuditTrailMemoAttachDTO("RISK_ASSESSMENT_COMMENTS", "riskMtsn", "riskAttachmentGrp"));
                break;
            case "CLOSURE":
                memoAttachDTO.add(new AuditTrailMemoAttachDTO("CLOSURE_COMMENTS", "closureMtsn", "closureAttachmentGrp"));
                break;
            default:
                break;
        }
        return memoAttachDTO;
    }

    public AuditTrailResponseDTO getFmeAuditTrailRecords(String fmesn, String businessUnit) throws Exception {
        AuditTrailResponseDTO response = new AuditTrailResponseDTO();
        String[] tableNames = {"FAILURE_MODE_EFFECTS", "PROCESSING", "TASK_PLANNING", "APPROVALS", "CLOSURE"};
        List<AuditTrailRecordDTO> records = new ArrayList<>();
        Map<String, List<AuditTrailColumnDTO>> fmeAuditTrailColumns = getFmeAuditTrailColumns();
        List<Object> fmeRecordHist = null;
        for (String tableName : tableNames) {
            AuditTrailRecordDTO auditTrailRecord = new AuditTrailRecordDTO();
            auditTrailRecord.setTableName(tableName);
            auditTrailRecord.setColumnNames(fmeAuditTrailColumns.get(tableName));
            if("TASK_PLANNING".equals(tableName) || "APPROVALS".equals(tableName)) {
                auditTrailRecord.setRowData(getFmeAuditTrailRowData(tableName, fmesn, businessUnit));
            } else {
                if(fmeRecordHist == null) {
                    fmeRecordHist = getFmeAuditTrailRowData(tableName, fmesn, businessUnit);
                }
                auditTrailRecord.setRowData(fmeRecordHist);
            }

            auditTrailRecord.setMemoAttachments(getFmeAuditTrailMemoAttachment(tableName));
            records.add(auditTrailRecord);
        }
        response.setAuditTrailRecords(records);
        return response;
    }

    private Map<String, List<AuditTrailColumnDTO>> getFmeAuditTrailColumns() {
        Map<String, List<AuditTrailColumnDTO>> columnResponse = new HashMap<>();
        List<Field> allFields;
        List<String> processingColumns = Arrays.asList(
                "fmesn",
                "dueDate",
                "fmeExtension",
                "scheduleStatus",
                "category",
                "owner",
                "processingMtsn",
                "processingAttachGrp",
                "isProcessingTextRevised",
                "isProcessingAttachRevised",
                "taskPlanComplete",
                EnumTypes.FIELD_NAME.WHO_MODIFIED.getValue(),
                EnumTypes.FIELD_NAME.DATE_MODIFIED.getValue()
        );
        List<String> closureColumns = Arrays.asList(
                "fmesn",
                "fmeDocumentCompleted",
                "closureMtsn",
                "closureAttachmentGrp",
                "isClosureTextRevised",
                "isClosureAttachmentRevised",
                EnumTypes.FIELD_NAME.WHO_MODIFIED.getValue(),
                EnumTypes.FIELD_NAME.DATE_MODIFIED.getValue()
        );
        List<String> commonColumns = Arrays.asList(
                "fmesn",
                EnumTypes.FIELD_NAME.WHO_MODIFIED.getValue(),
                EnumTypes.FIELD_NAME.DATE_MODIFIED.getValue()
        );

        allFields = getAllFields(new ArrayList(), FmeRecordHist.class);
        List<AuditTrailColumnDTO> columnDtos = allFields.stream().
                filter(item -> (((!processingColumns.contains(item.getName()) && !closureColumns.contains(item.getName()))
                        || commonColumns.contains(item.getName())) && !item.getName().toUpperCase().endsWith("PK"))).
                map(column -> {
                    AuditTrailColumnDTO auditTrailColumn = new AuditTrailColumnDTO();
                    auditTrailColumn.setDataField(column.getName());
                    return auditTrailColumn;
                }).
                collect(Collectors.toList());
        columnResponse.put("FAILURE_MODE_EFFECTS", columnDtos);

        columnDtos = processingColumns.stream().
                map(column -> {
                    AuditTrailColumnDTO auditTrailColumn = new AuditTrailColumnDTO();
                    auditTrailColumn.setDataField(column);
                    return auditTrailColumn;
                }).
                collect(Collectors.toList());
        columnResponse.put("PROCESSING", columnDtos);

        columnDtos = closureColumns.stream().
                map(column -> {
                    AuditTrailColumnDTO auditTrailColumn = new AuditTrailColumnDTO();
                    auditTrailColumn.setDataField(column);
                    return auditTrailColumn;
                }).
                collect(Collectors.toList());
        columnResponse.put("CLOSURE", columnDtos);

        allFields = getAllFields(new ArrayList(), FmeTaskPlanHist.class);
        columnDtos = allFields.stream().
                filter(item -> (!item.getName().toUpperCase().endsWith("PK"))).
                map(column -> {
                    AuditTrailColumnDTO auditTrailColumn = new AuditTrailColumnDTO();
                    auditTrailColumn.setDataField(column.getName());
                    return auditTrailColumn;
                }).
                collect(Collectors.toList());
        columnResponse.put("TASK_PLANNING", columnDtos);

        allFields = getAllFields(new ArrayList(), FmeAppr.class);
        columnDtos = allFields.stream().
                filter(item -> (!item.getName().toUpperCase().endsWith("PK"))).
                map(column -> {
                    AuditTrailColumnDTO auditTrailColumn = new AuditTrailColumnDTO();
                    auditTrailColumn.setDataField(column.getName());
                    return auditTrailColumn;
                }).
                collect(Collectors.toList());
        columnResponse.put("APPROVALS", columnDtos);

        return columnResponse;
    }

    private List<Object> getFmeAuditTrailRowData(String tableName, String fmesn, String businessUnit) throws Exception {
        List<Object> rowData = null;
        Map<String, Object> criteria = new HashMap<>();
        criteria.put("fmesn", Long.parseLong(fmesn));
        switch (tableName) {
            case "FAILURE_MODE_EFFECTS":
            case "PROCESSING":
            case "CLOSURE":
                rowData = auditTrailDao.getAuditTrail((Class)FmeRecordHist.class, criteria, businessUnit);
                break;
            case "TASK_PLANNING":
                rowData = auditTrailDao.getAuditTrail((Class)FmeTaskPlanHist.class, criteria, businessUnit);
                break;
            case "APPROVALS":
                rowData = auditTrailDao.getAuditTrail((Class)FmeAppr.class, criteria, businessUnit);
            default:
                break;
        }
        return rowData;
    }

    private List<AuditTrailMemoAttachDTO> getFmeAuditTrailMemoAttachment(String tableName) {
        List<AuditTrailMemoAttachDTO> memoAttachDTO = new ArrayList<>();
        switch (tableName) {
            case "FAILURE_MODE_EFFECTS":
                memoAttachDTO.add(new AuditTrailMemoAttachDTO("APPROVALS_COMMENTS", "approvalMtsn", "attachGrpAppr"));
                break;
            case "PROCESSING":
                memoAttachDTO.add(new AuditTrailMemoAttachDTO("PROCESSING_COMMENTS", "processingMtsn", "processingAttachGrp"));
                memoAttachDTO.add(new AuditTrailMemoAttachDTO("RISK_ASSESSMENT_COMMENTS", "riskMtsn", "riskAttachmentGrp"));
                break;
            case "CLOSURE":
                memoAttachDTO.add(new AuditTrailMemoAttachDTO("CLOSURE_COMMENTS", "closureMtsn", "closureAttachmentGrp"));
                break;
            default:
                break;
        }
        return memoAttachDTO;
    }

    public AuditTrailResponseDTO getCmAuditTrailRecords(String cmsn, String businessUnit) throws Exception {
        AuditTrailResponseDTO response = new AuditTrailResponseDTO();
        List<String> tableNames = new ArrayList<>(Arrays.asList("CHANGE_MANAGEMENT", "PROCESSING", "TASK_PLANNING", "CLOSURE"));

        CmTypeHist typeHist = null;
        if (!StringHelper.isNullorEmpty(cmsn)) {
            CmRecord cmRecord = changeManagementDAO.getCmRecordByCmsn(Long.parseLong(cmsn), businessUnit);
            typeHist = cmTypeDAO.getCmTypeHistByRevision(cmRecord.getCmType(), cmRecord.getTypeRev(), Arrays.asList(businessUnit));
            if(isCmEngineeringChangeRequest(typeHist)) {
                // Inserting Process related table after exisiting Process related tables (PROCESSING, TASK_PLANNING)
                tableNames.add(3, "ENGINEERING_CHANGE_REQUEST_RELATION");
            }
        }

        List<AuditTrailRecordDTO> records = new ArrayList<>();
        Map<String, List<AuditTrailColumnDTO>> cmAuditTrailColumns = getCmAuditTrailColumns(typeHist);
        List<Object> cmRecordHist = null;
        for (String tableName : tableNames) {
            AuditTrailRecordDTO auditTrailRecord = new AuditTrailRecordDTO();
            auditTrailRecord.setTableName(tableName);
            auditTrailRecord.setColumnNames(cmAuditTrailColumns.get(tableName));
            if ("TASK_PLANNING".equals(tableName)) {
                auditTrailRecord.setRowData(getCmAuditTrailRowData(tableName, cmsn, businessUnit));
            } else if ("ENGINEERING_CHANGE_REQUEST_RELATION".equals(tableName)) {
                auditTrailRecord.setRowData(getCmAuditTrailRowData(tableName, cmsn, businessUnit));
            } else {
                if(cmRecordHist == null) {
                    cmRecordHist = getCmAuditTrailRowData(tableName, cmsn, businessUnit);
                }
                auditTrailRecord.setRowData(cmRecordHist);
            }

            auditTrailRecord.setMemoAttachments(getCmAuditTrailMemoAttachment(tableName));
            records.add(auditTrailRecord);
        }
        response.setAuditTrailRecords(records);
        return response;
    }

    private Boolean isCmEngineeringChangeRequest(CmTypeHist cmTypeHist) {
        return !isNull(cmTypeHist) && "engineeringChangeRequest".equals(cmTypeHist.getCmStyle());
    }

    private Map<String, List<AuditTrailColumnDTO>> getCmAuditTrailColumns(CmTypeHist cmTypeHist) {
        Map<String, List<AuditTrailColumnDTO>> columnResponse = new HashMap<>();
        List<Field> allFields;
        List<String> processingColumns = new ArrayList<>(Arrays.asList(
                "cmsn",
                "dueDate",
                "cmExtension",
                "category",
                "owner",
                "processingMtsn",
                "processingAttachGrp",
                "isProcessingTextRevised",
                "isProcessingAttachRevised",
                "isChangeDescTextRevised",
                "isChangeDescAttachRevised",
                "isReasonChangeTextRevised",
                "isReasonChangeAttachRevised",
                "taskPlanComplete",
                EnumTypes.FIELD_NAME.WHO_MODIFIED.getValue(),
                EnumTypes.FIELD_NAME.DATE_MODIFIED.getValue()
        ));
        if (!isCmEngineeringChangeRequest(cmTypeHist)) {
            List<String> nonEngineeringColumns = Arrays.asList(
                    "changeClassification",
                    "changeDisposition",
                    "category",
                    "dmNum",
                    "ncNum",
                    "caNum",
                    "chNum",
                    "cmNum"
            );
            processingColumns.addAll(nonEngineeringColumns);
        }
        List<String> closureColumns = Arrays.asList(
                "cmsn",
                "cmDocumentCompleted",
                "closureMtsn",
                "closureAttachmentGrp",
                "isClosureTextRevised",
                "isClosureAttachmentRevised",
                EnumTypes.FIELD_NAME.WHO_MODIFIED.getValue(),
                EnumTypes.FIELD_NAME.DATE_MODIFIED.getValue()
        );
        List<String> commonColumns = Arrays.asList(
                "cmsn",
                EnumTypes.FIELD_NAME.WHO_MODIFIED.getValue(),
                EnumTypes.FIELD_NAME.DATE_MODIFIED.getValue()
        );

        allFields = getAllFields(new ArrayList(), CmRecordHist.class);
        List<AuditTrailColumnDTO> columnDtos = allFields.stream().
                filter(item -> (((!processingColumns.contains(item.getName()) && !closureColumns.contains(item.getName()))
                        || commonColumns.contains(item.getName())) && !item.getName().toUpperCase().endsWith("PK"))).
                map(column -> {
                    AuditTrailColumnDTO auditTrailColumn = new AuditTrailColumnDTO();
                    auditTrailColumn.setDataField(column.getName());
                    return auditTrailColumn;
                }).
                collect(Collectors.toList());
        columnResponse.put("CHANGE_MANAGEMENT", columnDtos);

        columnDtos = processingColumns.stream().
                map(column -> {
                    AuditTrailColumnDTO auditTrailColumn = new AuditTrailColumnDTO();
                    auditTrailColumn.setDataField(column);
                    return auditTrailColumn;
                }).
                collect(Collectors.toList());
        columnResponse.put("PROCESSING", columnDtos);

        columnDtos = closureColumns.stream().
                map(column -> {
                    AuditTrailColumnDTO auditTrailColumn = new AuditTrailColumnDTO();
                    auditTrailColumn.setDataField(column);
                    return auditTrailColumn;
                }).
                collect(Collectors.toList());
        columnResponse.put("CLOSURE", columnDtos);

        allFields = getAllFields(new ArrayList(), CmTaskPlanHist.class);
        columnDtos = allFields.stream().
                filter(item -> (!item.getName().toUpperCase().endsWith("PK"))).
                map(column -> {
                    AuditTrailColumnDTO auditTrailColumn = new AuditTrailColumnDTO();
                    auditTrailColumn.setDataField(column.getName());
                    return auditTrailColumn;
                }).
                collect(Collectors.toList());
        columnResponse.put("TASK_PLANNING", columnDtos);

        allFields = getAllFields(new ArrayList(), CmEngChngReqRelHist.class);
        columnDtos = allFields.stream().
                filter(item -> (!item.getName().toUpperCase().endsWith("PK"))).
                map(column -> {
                    AuditTrailColumnDTO auditTrailColumn = new AuditTrailColumnDTO();
                    auditTrailColumn.setDataField(column.getName());
                    return auditTrailColumn;
                }).
                collect(Collectors.toList());
        columnResponse.put("ENGINEERING_CHANGE_REQUEST_RELATION", columnDtos);

        return columnResponse;
    }

    private List<Object> getCmAuditTrailRowData(String tableName, String cmsn, String businessUnit) throws Exception {
        List<Object> rowData = null;
        Map<String, Object> criteria = new HashMap<>();
        criteria.put("cmsn", Long.parseLong(cmsn));
        switch (tableName) {
            case "CHANGE_MANAGEMENT":
            case "PROCESSING":
            case "CLOSURE":
                rowData = auditTrailDao.getAuditTrail((Class)CmRecordHist.class, criteria, businessUnit);
                break;
            case "TASK_PLANNING":
                rowData = auditTrailDao.getAuditTrail((Class)CmTaskPlanHist.class, criteria, businessUnit);
                break;
            case "ENGINEERING_CHANGE_REQUEST_RELATION":
                rowData = auditTrailDao.getAuditTrail((Class) CmEngChngReqRelHist.class, criteria, businessUnit);
                break;
            default:
                break;
        }
        return rowData;
    }

    private List<AuditTrailMemoAttachDTO> getCmAuditTrailMemoAttachment(String tableName) {
        List<AuditTrailMemoAttachDTO> memoAttachDTO = new ArrayList<>();
        switch (tableName) {
            case "CHANGE_MANAGEMENT":
                memoAttachDTO.add(new AuditTrailMemoAttachDTO("APPROVALS_COMMENTS", "approvalMtsn", "attachGrpAppr"));
                break;
            case "PROCESSING":
                memoAttachDTO.add(new AuditTrailMemoAttachDTO("PROCESSING_COMMENTS", "processingMtsn", "processingAttachGrp"));
                memoAttachDTO.add(new AuditTrailMemoAttachDTO("CHANGE_DESC", "changeDescMtsn", "changeDescAttachGrp"));
                memoAttachDTO.add(new AuditTrailMemoAttachDTO("REASON_FOR_CHANGE", "reasonChangeMtsn", "reasonChangeAttachGrp"));
                break;
            case "CLOSURE":
                memoAttachDTO.add(new AuditTrailMemoAttachDTO("CLOSURE_COMMENTS", "closureMtsn", "closureAttachmentGrp"));
                break;
            case "TASK_PLANNING":
                memoAttachDTO.add(new AuditTrailMemoAttachDTO("TASK_PLAN_COMMENTS", "taskPlanMtsn", "attachGrpTaskPlan"));
                memoAttachDTO.add(new AuditTrailMemoAttachDTO("RESULTS", "resultMtsn", "attachGrpResult"));
                break;
            default:
                break;
        }
        return memoAttachDTO;
    }

    public List<AuditTrailRecordDTO> getItemMasterAuditTrailRecords(String partNumber, String businessUnit) {
        List<AuditTrailRecordDTO> records = new ArrayList<>();
        List<String> tableNames = new ArrayList<>(Arrays.asList("PART_NUMBER", "SERIAL_NUMBER_CONTROL", "INTEGRATION"));
        Map<String, List<AuditTrailColumnDTO>> itemMasterAuditTrailColumns = getItemMasterAuditTrailColumns();
        List<Object> rowData = new ArrayList<>(itemDAO.getGItemMasterAuditList(partNumber, businessUnit));
        for (String tableName : tableNames) {
            AuditTrailRecordDTO auditTrailRecord = new AuditTrailRecordDTO();
            auditTrailRecord.setTableName(tableName);
            auditTrailRecord.setColumnNames(itemMasterAuditTrailColumns.get(tableName));
            auditTrailRecord.setRowData(rowData);
            auditTrailRecord.setMemoAttachments(Collections.emptyList());
            records.add(auditTrailRecord);
        }
        return records;
    }

    private Map<String, List<AuditTrailColumnDTO>> getItemMasterAuditTrailColumns() {
        Map<String, List<AuditTrailColumnDTO>> columnResponse = new HashMap<>();
        List<Field> allFields = getAllFields(new ArrayList<>(), GItemMasterAuditDTO.class);
        List<String> snControlColumns = Arrays.asList(
                EnumTypes.FIELD_NAME.PART_NUMBER.getValue(),
                EnumTypes.FIELD_NAME.BUSINESS_UNIT.getValue(),
                EnumTypes.FIELD_NAME.REVISION.getValue(),
                EnumTypes.FIELD_NAME.WHO_MODIFIED.getValue(),
                EnumTypes.FIELD_NAME.DATE_MODIFIED.getValue(),
                "autoGenSerialNumber",
                "serialNumberUniqueness",
                "startingSerialNumber",
                "lastSerialNumberUsed",
                "endingSerialNumber",
                "partFamily",
                "patternNumber",
                "autoGenSnWorkOrder",
                "woSnSuffPattern",
                "promptCustSnInfo",
                "allowQtyGreaterThanOne",
                "manageByAssetNumber",
                "externallyManaged",
                "allowSnSpecialChars",
                "allowDupLlForAQty",
                "allowDupLlForQty"
        );
        List<String> integrationColumns = Arrays.asList(
                EnumTypes.FIELD_NAME.PART_NUMBER.getValue(),
                EnumTypes.FIELD_NAME.BUSINESS_UNIT.getValue(),
                EnumTypes.FIELD_NAME.REVISION.getValue(),
                EnumTypes.FIELD_NAME.WHO_MODIFIED.getValue(),
                EnumTypes.FIELD_NAME.DATE_MODIFIED.getValue(),
                "proprietary",
                "countryCode",
                "tcmOverConsumptionVld",
                "tariffCode",
                "designAuthority",
                "sendBuyerMatOverConsNotif",
                "prvntWoCloseOpenIp",
                "prvntWoCloseOpenNc",
                "prvntWoCloseMissingConfig",
                "prvntWoCloseIncompConfig",
                "prvntWoCloseDeviceConfig",
                "prvntWoCloseRoutedQty",
                "classKDefectLimit",
                "excessiveReworkLimit",
                "excessiveDeliddingLimit",
                "itemMake",
                "itemBuy",
                "itemCfeGfe",
                "inspRequired",
                "riPlanningRequired",
                "dfltLocationAccept"
        );
        List<String> commonColumns = Arrays.asList(
                EnumTypes.FIELD_NAME.PART_NUMBER.getValue(),
                EnumTypes.FIELD_NAME.BUSINESS_UNIT.getValue(),
                EnumTypes.FIELD_NAME.REVISION.getValue(),
                EnumTypes.FIELD_NAME.WHO_MODIFIED.getValue(),
                EnumTypes.FIELD_NAME.DATE_MODIFIED.getValue()
        );

        List<AuditTrailColumnDTO> columnDtos = allFields.stream()
                .filter(item -> (((!snControlColumns.contains(item.getName()) && !integrationColumns.contains(item.getName()))
                        || commonColumns.contains(item.getName())) && !item.getName().toUpperCase().endsWith("PK")))
                .map(column -> {
                    AuditTrailColumnDTO auditTrailColumn = new AuditTrailColumnDTO();
                    auditTrailColumn.setDataField(column.getName());
                    return auditTrailColumn;
                }).toList();
        columnResponse.put("PART_NUMBER", columnDtos);

        columnDtos = snControlColumns.stream()
                .map(column -> {
                    AuditTrailColumnDTO auditTrailColumn = new AuditTrailColumnDTO();
                    auditTrailColumn.setDataField(column);
                    return auditTrailColumn;
                }).toList();
        columnResponse.put("SERIAL_NUMBER_CONTROL", columnDtos);

        columnDtos = integrationColumns.stream()
                .map(column -> {
                    AuditTrailColumnDTO auditTrailColumn = new AuditTrailColumnDTO();
                    auditTrailColumn.setDataField(column);
                    return auditTrailColumn;
                }).toList();
        columnResponse.put("INTEGRATION", columnDtos);

        return columnResponse;
    }
}
