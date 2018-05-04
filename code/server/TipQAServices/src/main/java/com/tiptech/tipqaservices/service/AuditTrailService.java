/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AuditTrailDAO;
import com.tiptech.tipqadatamodel.domain.AmRecordHist;
import com.tiptech.tipqadatamodel.domain.CalineCaCo;
import com.tiptech.tipqadatamodel.domain.CalineCaCoHist;
import com.tiptech.tipqadatamodel.domain.CalineClsHist;
import com.tiptech.tipqadatamodel.domain.CalineD;
import com.tiptech.tipqadatamodel.domain.CalineDHist;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.CorrectHist;
import com.tiptech.tipqadatamodel.domain.NonconformHist;
import com.tiptech.tipqadatamodel.domain.RiRecordAudit;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.AuditTrailColumnDTO;
import com.tiptech.tipqaservices.dto.AuditTrailRecordDTO;
import com.tiptech.tipqaservices.dto.AuditTrailResponseDTO;
import java.lang.reflect.Field;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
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
    
    private Map<String, List<Class>> auditTralTableByModule = new HashMap<>();
    
    private Map<String, String> moduleSnMap = new HashMap<>();
    
    public AuditTrailService(){
        //Corrective action audit trail config
        List caHistTables = new ArrayList<>();
        caHistTables.add(CorrectHist.class);
        caHistTables.add(CalineDHist.class);
        caHistTables.add(CalineCaCoHist.class);
        caHistTables.add(CalineClsHist.class);
        auditTralTableByModule.put(EnumTypes.MODULE_NAME.CA.toString(), caHistTables);
        
        //Corrective action audit trail config
        List ncHistTables = new ArrayList<>();
        ncHistTables.add(NonconformHist.class);
        auditTralTableByModule.put(EnumTypes.MODULE_NAME.NC.toString(), ncHistTables);
        
        //AM audit trail config
        List amHistTables = new ArrayList<>();
        amHistTables.add(AmRecordHist.class);
        auditTralTableByModule.put(EnumTypes.MODULE_NAME.AM.toString(), amHistTables);
        
        //Source Inspection audit trail config
        List siHistTables = new ArrayList<>();
        siHistTables.add(RiRecordAudit.class);
        auditTralTableByModule.put(EnumTypes.MODULE_NAME.RI.toString(), siHistTables);
        
        //Initialize unique sn for hibernate query criteria
        moduleSnMap.put(EnumTypes.MODULE_NAME.CA.toString(), "casn");
        moduleSnMap.put(EnumTypes.MODULE_NAME.NC.toString(), "ncsn");
        moduleSnMap.put(EnumTypes.MODULE_NAME.AM.toString(), "amsn");
        moduleSnMap.put(EnumTypes.MODULE_NAME.RI.toString(), "risn");
        
    }
    
    public AuditTrailResponseDTO getAuditTrailRecords(long moduleSn, String moduleName, String businessUnit) throws Exception{
        
        AuditTrailResponseDTO response = new AuditTrailResponseDTO();
        List<AuditTrailRecordDTO> records = new ArrayList<>();
        //Get all table names for given module
        //For each table
        //      1) =>Create AuditTrailRecord.java
        //      2) =>Fill table name
        //      3) =>Fill List<AuditTrailColumnDTO> columnNames
        //      4) =>Fill List<Object> rowData;
        //Add List<AuditTralRecord> in 	AuditTrailResponseDTO object
        Map<String, Long> criteria = new HashMap<>();
        criteria.put(moduleSnMap.get(moduleName), moduleSn);
        List<Class> auditTrailTables = auditTralTableByModule.get(moduleName);
   
        if(moduleSn == 0 || auditTrailTables == null || auditTrailTables.isEmpty() || StringHelper.isNullorEmpty(businessUnit)){
            response.setMessage("REQUEST_PARAMS_INVALID");
            return response;
        }

        for(Class classType : auditTrailTables){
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
            List<Object> rowData = auditTrailDao.getAuditTrail(classType, criteria, businessUnit);
            auditTrailRecord.setRowData(rowData);
            records.add(auditTrailRecord);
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
