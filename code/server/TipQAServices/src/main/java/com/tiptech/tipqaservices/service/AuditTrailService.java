/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AuditTrailDAO;
import com.tiptech.tipqadatamodel.domain.AmRecordHist;
import com.tiptech.tipqadatamodel.domain.AmResultHist;
import com.tiptech.tipqadatamodel.domain.CaFollowupHist;
import com.tiptech.tipqadatamodel.domain.CaTaskPlanHist;
import com.tiptech.tipqadatamodel.domain.CalineCaCoHist;
import com.tiptech.tipqadatamodel.domain.CalineClsHist;
import com.tiptech.tipqadatamodel.domain.CalineDHist;
import com.tiptech.tipqadatamodel.domain.CorrectHist;
import com.tiptech.tipqadatamodel.domain.IpRecordAudit;
import com.tiptech.tipqadatamodel.domain.IpResultAudit;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanHist;
import com.tiptech.tipqadatamodel.domain.NclineCHist;
import com.tiptech.tipqadatamodel.domain.NclineClsHist;
import com.tiptech.tipqadatamodel.domain.NclineDHist;
import com.tiptech.tipqadatamodel.domain.NclineHist;
import com.tiptech.tipqadatamodel.domain.NonconformHist;
import com.tiptech.tipqadatamodel.domain.RiRecordAudit;
import com.tiptech.tipqadatamodel.domain.RiResultAudit;
import com.tiptech.tipqadatamodel.domain.RiSrcResultAudit;
import com.tiptech.tipqadatamodel.domain.RiTransactHist;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.AuditTrailColumnDTO;
import com.tiptech.tipqaservices.dto.AuditTrailRecordDTO;
import com.tiptech.tipqaservices.dto.AuditTrailResponseDTO;
import java.lang.reflect.Field;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "AuditTrailService")
@Scope("singleton")
public class AuditTrailService {
    
    @Autowired
    private AuditTrailDAO auditTrailDao;
    
    private Map<String, Map<Class, String>> auditTralTableByModule = new HashMap<>();
        
    public AuditTrailService(){
        //Corrective action audit trail config
        Map caHistTables = new LinkedHashMap();
        caHistTables.put(CorrectHist.class, "casn");
        caHistTables.put(CalineDHist.class, "casn");
        caHistTables.put(CalineCaCoHist.class, "casn");
        caHistTables.put(CaFollowupHist.class, "casn");
        caHistTables.put(CaTaskPlanHist.class, "casn");
        caHistTables.put(CalineClsHist.class, "casn");
        auditTralTableByModule.put(EnumTypes.MODULE_NAME.CA.toString(), caHistTables);
        
        //Nonconformance audit trail config
        Map ncHistTables = new LinkedHashMap();
        ncHistTables.put(NonconformHist.class, "ncsn");
        ncHistTables.put(NclineHist.class, "ncsn");
        ncHistTables.put(NclineDHist.class, "ncsn");
        ncHistTables.put(NclineCHist.class, "ncsn");
        ncHistTables.put(NcTaskPlanHist.class, "ncsn");
        ncHistTables.put(NclineClsHist.class, "ncsn");
        auditTralTableByModule.put(EnumTypes.MODULE_NAME.NC.toString(), ncHistTables);
        
        //AM audit trail config
        Map amHistTables = new LinkedHashMap();
        amHistTables.put(AmRecordHist.class, "amsn");
        amHistTables.put(AmResultHist.class, "amsn");
        auditTralTableByModule.put(EnumTypes.MODULE_NAME.AM.toString(), amHistTables);
        
        //Source Inspection audit trail config
        Map siHistTables = new LinkedHashMap();
        siHistTables.put(RiRecordAudit.class, "risn");
        siHistTables.put(RiResultAudit.class, "risn");
        siHistTables.put(RiSrcResultAudit.class, "srcsn");
        siHistTables.put(RiTransactHist.class, "receiverNum");
        auditTralTableByModule.put(EnumTypes.MODULE_NAME.RI.toString(), siHistTables);
        
        //IP Inspection audit trail config
        Map ipHistTables = new LinkedHashMap();
        ipHistTables.put(IpRecordAudit.class, "ipsn");
        ipHistTables.put(IpResultAudit.class, "ipsn");
        auditTralTableByModule.put(EnumTypes.MODULE_NAME.IP.toString(), ipHistTables);
        
    }
    
    public AuditTrailResponseDTO getAuditTrailRecords(long moduleSn, String moduleName, String businessUnit) throws Exception{
        
        AuditTrailResponseDTO response = new AuditTrailResponseDTO();
        List<AuditTrailRecordDTO> records = new ArrayList<>();
        /**Get all table names for given module
        For each table
              1) =>Create AuditTrailRecord.java
              2) =>Fill table name
              3) =>Fill List<AuditTrailColumnDTO> columnNames
              4) =>Fill List<Object> rowData;
         Add List<AuditTralRecord> in 	AuditTrailResponseDTO object
        **/
        Map<Class,String> auditTrailTables = auditTralTableByModule.get(moduleName);
   
        if(moduleSn == 0 || auditTrailTables == null || auditTrailTables.isEmpty() || StringHelper.isNullorEmpty(businessUnit)){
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
            for (Field field : allFields){
                AuditTrailColumnDTO dataField = new AuditTrailColumnDTO();
                dataField.setDataField(field.getName());
                columnNames.add(dataField);
            }
            auditTrailRecord.setColumnNames(columnNames);
            //4
            Map<String, Object> criteria = new HashMap<>();
            if(auditTrailTables.get(classType).equals("receiverNum")){
                //Exclusive for one case only
                //Other way of doing the same is to do join with main table of the module 
                criteria.put(auditTrailTables.get(classType), "SRC"+String.valueOf(moduleSn));
            }else{
                //For rest cases
                criteria.put(auditTrailTables.get(classType), moduleSn);
            }
                        
            List<Object> rowData = auditTrailDao.getAuditTrail(classType, criteria, businessUnit);
            auditTrailRecord.setRowData(rowData);
            //Do not display audit trail if no data
            if(!rowData.isEmpty()){
                records.add(auditTrailRecord);
            }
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
}