/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AuditTrailDAO;
import com.tiptech.tipqadatamodel.domain.CalineCaCo;
import com.tiptech.tipqadatamodel.domain.CalineCaCoHist;
import com.tiptech.tipqadatamodel.domain.CalineD;
import com.tiptech.tipqadatamodel.domain.CalineDHist;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.CorrectHist;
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
        List correctiveActionTables = new ArrayList<>();
        correctiveActionTables.add(CorrectHist.class);
        correctiveActionTables.add(CalineDHist.class);
        correctiveActionTables.add(CalineCaCoHist.class);
        auditTralTableByModule.put("CA", correctiveActionTables);
        
        //Initialize unique sn for hibernate query criteria
        moduleSnMap.put("CA", "casn");
        moduleSnMap.put("NC", "ncsn");
        moduleSnMap.put("AM", "amsn");
        moduleSnMap.put("RI", "risn");
        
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
