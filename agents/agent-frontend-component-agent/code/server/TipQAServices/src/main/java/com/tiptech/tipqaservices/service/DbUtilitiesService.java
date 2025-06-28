// LINT_TAG 4BC24C78C09C832002E3E0C20108120EE1D33A676FF65398036B363919207646
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.DbUtilitiesDAO;
import com.tiptech.tipqadatamodel.dto.DbUtilitiesConstraintsDTO;
import com.tiptech.tipqadatamodel.dto.DbUtilitiesFieldsDTO;
import com.tiptech.tipqadatamodel.dto.DbUtilitiesTablesDTO;
import com.tiptech.tipqadatamodel.dto.DbUtilitiesDbInfoDTO;
import com.tiptech.tipqadatamodel.dto.DbUtilitiesIdentitiesDTO;
import com.tiptech.tipqadatamodel.dto.DbUtilitiesIndexesDTO;
import com.tiptech.tipqadatamodel.dto.DbUtilitiesSequencesDTO;
import com.tiptech.tipqadatamodel.dto.DbUtilitiesTriggersDTO;
import com.tiptech.tipqadatamodel.dto.DbUtilitiesViewsDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author mwi
 */
@Service(value = "DbUtilitiesService")
@Scope("singleton")
public class DbUtilitiesService {
    
    @Autowired
    private DbUtilitiesDAO dbUtilitiesDAO;
    
    public DbUtilitiesDbInfoDTO getDbInfo(){
        DbUtilitiesDbInfoDTO response = new DbUtilitiesDbInfoDTO();
        
        List<DbUtilitiesTablesDTO> dbTableInfo = getDbTableInfo();
        response.setDbTableInfo(dbTableInfo);
        
        List<DbUtilitiesFieldsDTO> dbFieldInfo = getDbFieldInfo();
        response.setDbFieldInfo(dbFieldInfo);
        
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            List<DbUtilitiesTriggersDTO> dbTriggerInfo = getDbTriggerInfo();
            response.setDbTriggerInfo(dbTriggerInfo);
            
            List<DbUtilitiesSequencesDTO> dbSequenceInfo = getDbSequenceInfo();
            response.setDbSequenceInfo(dbSequenceInfo);
        }
        
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            List<DbUtilitiesIdentitiesDTO> dbIdentityInfo = getDbIdentityInfo();
            response.setDbIdentityInfo(dbIdentityInfo);            
        }
        
        List<DbUtilitiesViewsDTO> dbViewInfo = getDbViewInfo();
        response.setDbViewInfo(dbViewInfo);
        
        List<DbUtilitiesConstraintsDTO> dbConstraintInfo = getDbConstraintInfo();
        response.setDbConstraintInfo(dbConstraintInfo);
        
        List<DbUtilitiesIndexesDTO> dbIndexInfo = getDbIndexInfo();
        response.setDbIndexInfo(dbIndexInfo);
        
        saveTableFile(response.getDbTableInfo());
        saveIndexFile(response.getDbIndexInfo());
        saveFieldFile(response.getDbFieldInfo());
        saveConstraintFile(response.getDbConstraintInfo());
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            saveTriggerFile(response.getDbTriggerInfo());
            saveSequenceFile(response.getDbSequenceInfo());
        }
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            saveIdentityFile(response.getDbIdentityInfo());
        }
        saveViewFile(response.getDbViewInfo());
        
        return response;
    }
    
    public List<DbUtilitiesTablesDTO> getDbTableInfo() {
        List<DbUtilitiesTablesDTO> response = dbUtilitiesDAO.getDbTables();
        return response;
    }
    
    public List<DbUtilitiesFieldsDTO> getDbFieldInfo() {
        List<DbUtilitiesFieldsDTO> response = dbUtilitiesDAO.getDbFieldInfo();
        return response;
    }
    
    public List<DbUtilitiesTriggersDTO> getDbTriggerInfo() {
        List<DbUtilitiesTriggersDTO> response = dbUtilitiesDAO.getDbTriggerInfo();
        return response;
    }
    
    public List<DbUtilitiesSequencesDTO> getDbSequenceInfo() {
        List<DbUtilitiesSequencesDTO> response = dbUtilitiesDAO.getDbSequenceInfo();
        return response;
    }
    
    public List<DbUtilitiesViewsDTO> getDbViewInfo() {
        List<DbUtilitiesViewsDTO> response = dbUtilitiesDAO.getDbViewInfo();
        return response;
    }
    
    public List<DbUtilitiesIdentitiesDTO> getDbIdentityInfo() {
        List<DbUtilitiesIdentitiesDTO> response = dbUtilitiesDAO.getDbIdentityInfo();
        return response;
    }
    
    public List<DbUtilitiesConstraintsDTO> getDbConstraintInfo() {
        List<DbUtilitiesConstraintsDTO> response = dbUtilitiesDAO.getDbConstraintInfo();
        return response;
    }
    
    public List<DbUtilitiesIndexesDTO> getDbIndexInfo() {
        List<DbUtilitiesIndexesDTO> response = dbUtilitiesDAO.getDbIndexInfo();
        return response;
    }
    
    public static void saveTableFile(List<DbUtilitiesTablesDTO> tableList){
        File file = new File("C:\\TipQa\\TableList.txt");
        file.getParentFile().mkdirs();
        try (PrintWriter writer = new PrintWriter(file)) {
            for (int i = 0; i < tableList.size();i++){
                writer.println(tableList.get(i).toString());
            }
        } catch (FileNotFoundException e){
            System.out.println("File not found.");
        }
    }
    
    public static void saveIndexFile(List<DbUtilitiesIndexesDTO> indexList){
        File file = new File("C:\\TipQa\\IndexList.txt");
        file.getParentFile().mkdirs();
        try (PrintWriter writer = new PrintWriter(file)) {
            for (int i = 0; i < indexList.size();i++){
                writer.println(indexList.get(i).toString());
            }
        } catch (FileNotFoundException e){
            System.out.println("File not found.");
        }
    }
    
    public static void saveFieldFile(List<DbUtilitiesFieldsDTO> fieldList){
        File file = new File("C:\\TipQa\\FieldList.txt");
        file.getParentFile().mkdirs();
        try (PrintWriter writer = new PrintWriter(file)) {
            for (int i = 0; i < fieldList.size();i++){
                writer.println(fieldList.get(i).toString());
            }
        } catch (FileNotFoundException e){
            System.out.println("File not found.");
        }
    }
    
    public static void saveConstraintFile(List<DbUtilitiesConstraintsDTO> constraintList){
        File file = new File("C:\\TipQa\\ConstraintList.txt");
        file.getParentFile().mkdirs();
        try (PrintWriter writer = new PrintWriter(file)) {
            for (int i = 0; i < constraintList.size();i++){
                writer.println(constraintList.get(i).toString());
            }
        } catch (FileNotFoundException e){
            System.out.println("File not found.");
        }
    }
    
    public static void saveTriggerFile(List<DbUtilitiesTriggersDTO> triggerList){
        File file = new File("C:\\TipQa\\TriggerList.txt");
        file.getParentFile().mkdirs();
        try (PrintWriter writer = new PrintWriter(file)) {
            for (int i = 0; i < triggerList.size();i++){
                writer.println(triggerList.get(i).toString());
            }
        } catch (FileNotFoundException e){
            System.out.println("File not found.");
        }
    }
    
    public static void saveSequenceFile(List<DbUtilitiesSequencesDTO> sequenceList){
        File file = new File("C:\\TipQa\\SequenceList.txt");
        file.getParentFile().mkdirs();
        try (PrintWriter writer = new PrintWriter(file)) {
            for (int i = 0; i < sequenceList.size();i++){
                writer.println(sequenceList.get(i).toString());
            }
        } catch (FileNotFoundException e){
            System.out.println("File not found.");
        }
    }
    
    public static void saveIdentityFile(List<DbUtilitiesIdentitiesDTO> identityList){
        File file = new File("C:\\TipQa\\IdentityList.txt");
        file.getParentFile().mkdirs();
        try (PrintWriter writer = new PrintWriter(file)) {
            for (int i = 0; i < identityList.size();i++){
                writer.println(identityList.get(i).toString());
            }
        } catch (FileNotFoundException e){
            System.out.println("File not found.");
        }
    }
    
    public static void saveViewFile(List<DbUtilitiesViewsDTO> viewList){
        File file = new File("C:\\TipQa\\ViewList.txt");
        file.getParentFile().mkdirs();
        try (PrintWriter writer = new PrintWriter(file)) {
            for (int i = 0; i < viewList.size();i++){
                writer.println(viewList.get(i).toString());
            }
        } catch (FileNotFoundException e){
            System.out.println("File not found.");
        }
    }
}
