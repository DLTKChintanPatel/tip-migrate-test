// LINT_TAG 68F1D1F5D0861BED7A1857DD2A3692323C4C31C9CF77F978A53BA7EB71034448
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.DbUtilitiesConstraintsDTO;
import com.tiptech.tipqadatamodel.dto.DbUtilitiesFieldsDTO;
import com.tiptech.tipqadatamodel.dto.DbUtilitiesIdentitiesDTO;
import com.tiptech.tipqadatamodel.dto.DbUtilitiesIndexesDTO;
import com.tiptech.tipqadatamodel.dto.DbUtilitiesSequencesDTO;
import com.tiptech.tipqadatamodel.dto.DbUtilitiesTablesDTO;
import com.tiptech.tipqadatamodel.dto.DbUtilitiesTriggersDTO;
import com.tiptech.tipqadatamodel.dto.DbUtilitiesViewsDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mwi
 */
@Repository(value = "DbUtilitiesDAO")
@Transactional
public class DbUtilitiesDAO extends BaseDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<DbUtilitiesTablesDTO> getDbTables(){
        Session session = sessionFactory.getCurrentSession();
        
        List<String> queryResult;
        List<DbUtilitiesTablesDTO> tableNames = new ArrayList();
        
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            queryResult = session.createNativeQuery("select table_name from user_tables order by table_name asc").list();
        } else {
            queryResult = session.createNativeQuery("select table_name from information_schema.tables where table_type = 'BASE TABLE' order by table_name asc").list();
        }
        
        for (String element : queryResult) {
            DbUtilitiesTablesDTO record = new DbUtilitiesTablesDTO(element);
            tableNames.add(record);
        }
        return tableNames;    
    }
    
    public List<DbUtilitiesFieldsDTO> getDbFieldInfo(){
        Session session = sessionFactory.getCurrentSession();
        
        List<Object[]> queryResult;
        List<DbUtilitiesFieldsDTO> dbFieldInfo  = new ArrayList();
        String queryText;
        
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            queryText = "select table_name, column_name, nullable, char_length, data_precision, data_scale, data_type, data_default from user_tab_columns order by table_name asc";
            queryResult = session.createNativeQuery(queryText).list();
        } else {
            queryText = "select table_name, column_name, is_nullable, character_maximum_length, numeric_precision, numeric_scale, data_type, column_default from information_schema.columns order by table_name asc"; 
            queryResult = session.createNativeQuery(queryText).list();
        }
        
        for (Object[] element : queryResult) {
            DbUtilitiesFieldsDTO record = new DbUtilitiesFieldsDTO(element);
            dbFieldInfo.add(record);
        }
        
        return dbFieldInfo;
    }
    
    public List<DbUtilitiesTriggersDTO> getDbTriggerInfo(){
        Session session = sessionFactory.getCurrentSession();
        
        List<Object[]> queryResult;
        List<DbUtilitiesTriggersDTO> dbTriggerInfo  = new ArrayList();
        String queryText;
        
        queryText = "select table_name, trigger_name, trigger_body from user_triggers order by table_name asc";
        queryResult = session.createNativeQuery(queryText).list();
                
        for (Object[] element : queryResult) {
            DbUtilitiesTriggersDTO record = new DbUtilitiesTriggersDTO(element);
            dbTriggerInfo.add(record);
        }
        
        return dbTriggerInfo;
    }
    
    public List<DbUtilitiesSequencesDTO> getDbSequenceInfo(){
        Session session = sessionFactory.getCurrentSession();
        
        List<Object[]> queryResult;
        List<DbUtilitiesSequencesDTO> dbSequenceInfo  = new ArrayList();
        
        queryResult = session.createNativeQuery("select sequence_name, min_value, increment_by, cache_size from user_sequences order by sequence_name asc").list();
                
        for (Object[] element : queryResult) {
            DbUtilitiesSequencesDTO record = new DbUtilitiesSequencesDTO(element);
            dbSequenceInfo.add(record);
        }
        
        return dbSequenceInfo;
    }
    
    public List<DbUtilitiesViewsDTO> getDbViewInfo(){
        Session session = sessionFactory.getCurrentSession();
        
        List<Object[]> queryResult;
        List<DbUtilitiesViewsDTO> dbViewInfo  = new ArrayList();
        
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            queryResult = session.createNativeQuery("select view_name, text from user_views order by view_name asc").list();
        } else {
            queryResult = session.createNativeQuery("select sysobjects.name, syscomments.text from sysobjects, syscomments where sysobjects.type = 'V' and sysobjects.category = 0 and syscomments.id = sysobjects.id order by sysobjects.name asc").list();
        }
                
        for (Object[] element : queryResult) {
            DbUtilitiesViewsDTO record = new DbUtilitiesViewsDTO(element);
            dbViewInfo.add(record);
        }
        
        return dbViewInfo;
    }
    
    public List<DbUtilitiesIdentitiesDTO> getDbIdentityInfo(){
        Session session = sessionFactory.getCurrentSession();
        
        List<Object[]> queryResult;
        List<DbUtilitiesIdentitiesDTO> dbIdentityInfo  = new ArrayList();
        
        queryResult = session.createNativeQuery("select table_name, column_name from information_schema.columns where columnproperty(object_id(table_name), column_name, 'IsIdentity') = 1 order by table_name asc").list();
                        
        for (Object[] element : queryResult) {
            DbUtilitiesIdentitiesDTO record = new DbUtilitiesIdentitiesDTO(element);
            dbIdentityInfo.add(record);
        }
        
        return dbIdentityInfo;
    }
    
    public List<DbUtilitiesConstraintsDTO> getDbConstraintInfo() {
        Session session = sessionFactory.getCurrentSession();
        
        List<Object[]> queryResult;
        List<DbUtilitiesConstraintsDTO> dbConstraintInfo  = new ArrayList();
        String queryText;
        
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            queryText = "select UCC.TABLE_NAME, UCC.COLUMN_NAME, UCC.CONSTRAINT_NAME, 'FOREIGN KEY' as CONSTRAINT_TYPE, " +
                    " UC2.TABLE_NAME as REFERENCE_TABLE, UC2.CONSTRAINT_NAME as REFERENCE_COLUMN, UCC.POSITION as COLUMN_POSITION " +
                    " from USER_CONS_COLUMNS UCC " +
                    " join USER_CONSTRAINTS UC on UCC.CONSTRAINT_NAME = UC.CONSTRAINT_NAME " +
                    " join USER_CONSTRAINTS UC2 on UC.R_CONSTRAINT_NAME = UC2.CONSTRAINT_NAME " +
                    " where UC.CONSTRAINT_TYPE = 'R' " +
                    " and UCC.CONSTRAINT_NAME not like 'BIN$%' " +
                    " union all " +
                    " select UCC.TABLE_NAME, UCC.COLUMN_NAME, UCC.CONSTRAINT_NAME, 'PRIMARY KEY' as CONSTRAINT_TYPE, " +
                    " null as REFERENCE_TABLE, null as REFERENCE_COLUMN, UCC.POSITION as COLUMN_POSITION " +
                    " from USER_CONS_COLUMNS UCC " +
                    " join USER_CONSTRAINTS UC on UCC.CONSTRAINT_NAME = UC.CONSTRAINT_NAME " +
                    " where UC.CONSTRAINT_TYPE = 'P' " +
                    " and UCC.CONSTRAINT_NAME not like 'BIN$%' " +
                    " order by TABLE_NAME, CONSTRAINT_NAME, COLUMN_POSITION ";
            queryResult = session.createNativeQuery(queryText).list();
        } else {
            queryText = "select TC.TABLE_NAME, CCU.COLUMN_NAME, TC.CONSTRAINT_NAME, TC.CONSTRAINT_TYPE, " +
                    " CCU2.TABLE_NAME as REFERENCE_TABLE, CCU2.COLUMN_NAME as REFERENCE_COLUMN, KCU.ORDINAL_POSITION as COLUMN_POSITION " +
                    " from INFORMATION_SCHEMA.TABLE_CONSTRAINTS TC, INFORMATION_SCHEMA.CONSTRAINT_COLUMN_USAGE CCU, " +
                    " INFORMATION_SCHEMA.REFERENTIAL_CONSTRAINTS RC, INFORMATION_SCHEMA.CONSTRAINT_COLUMN_USAGE CCU2, INFORMATION_SCHEMA.KEY_COLUMN_USAGE KCU " +
                    " where TC.CONSTRAINT_TYPE = 'FOREIGN KEY' " +
                    " and CCU.TABLE_NAME = TC.TABLE_NAME " +
                    " and CCU.CONSTRAINT_NAME = TC.CONSTRAINT_NAME " +
                    " and RC.CONSTRAINT_NAME = TC.CONSTRAINT_NAME " +
                    " and CCU2.CONSTRAINT_NAME = RC.UNIQUE_CONSTRAINT_NAME " +
                    " and KCU.TABLE_NAME = CCU2.TABLE_NAME " +
                    " and KCU.CONSTRAINT_NAME = CCU2.CONSTRAINT_NAME " +
                    " and KCU.COLUMN_NAME = CCU2.COLUMN_NAME " +
                    " union all " +
                    " select TC.TABLE_NAME, CCU.COLUMN_NAME, TC.CONSTRAINT_NAME, TC.CONSTRAINT_TYPE, " + 
                    " null as REFERENCE_TABLE, null as REFERENCE_COLUMN, KCU.ORDINAL_POSITION as COLUMN_POSITION " +
                    " from INFORMATION_SCHEMA.TABLE_CONSTRAINTS TC, INFORMATION_SCHEMA.CONSTRAINT_COLUMN_USAGE CCU, INFORMATION_SCHEMA.KEY_COLUMN_USAGE KCU " +
                    " where and TC.CONSTRAINT_TYPE = 'PRIMARY KEY' " +
                    " and CCU.TABLE_NAME = TC.TABLE_NAME " +
                    " and CCU.CONSTRAINT_NAME = TC.CONSTRAINT_NAME " +
                    " and KCU.TABLE_NAME = CCU.TABLE_NAME " +
                    " and KCU.CONSTRAINT_NAME = CCU.CONSTRAINT_NAME " +
                    " and KCU.COLUMN_NAME = CCU.COLUMN_NAME " +
                    " order by TC.TABLE_NAME, TC.CONSTRAINT_NAME, KCU.ORDINAL_POSITION "; 
            queryResult = session.createNativeQuery(queryText).list();
        }
        
        for (Object[] element : queryResult) {
            DbUtilitiesConstraintsDTO record = new DbUtilitiesConstraintsDTO(element);
            dbConstraintInfo.add(record);
        }
        
        return dbConstraintInfo;        
    }
    
    public List<DbUtilitiesIndexesDTO> getDbIndexInfo() {
        Session session = sessionFactory.getCurrentSession();
        
        List<Object[]> queryResult;
        List<DbUtilitiesIndexesDTO> dbIndexInfo  = new ArrayList();
        String queryText;
        
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            queryText = "select UIC.INDEX_NAME, UIC.TABLE_NAME, UIC.COLUMN_NAME, UIC.COLUMN_POSITION, " +
                    " decode(UI.UNIQUENESS, 'UNIQUE', 'Y', 'N') as INDEX_TYPE, decode(UIC.DESCEND, 'ASC', 'A', 'D') as SORT_ORDER " +
                    " from USER_IND_COLUMNS UIC " +
                    " join USER_INDEXES UI on UI.INDEX_NAME = UIC.INDEX_NAME " +
                    " where UIC.INDEX_NAME not like 'BIN$%' " +
                    " order by UIC.TABLE_NAME, UIC.INDEX_NAME, UIC.COLUMN_POSITION ";
            queryResult = session.createNativeQuery(queryText).list();
        } else {
            queryText = "select ind.name, t.name, col.name, ic.index_column_id, " +
                    " (IIF(ind.is_unique=0, 'N', 'Y')) as Index_Type, (IIF(ic.is_descending_key=0, 'A', 'D')) as Sort_Order " +
                    " from sys.indexes ind " +
                    " inner join sys.index_columns ic ON  ind.object_id = ic.object_id and ind.index_id = ic.index_id " +
                    " inner join sys.columns col ON ic.object_id = col.object_id and ic.column_id = col.column_id " +
                    " inner join sys.tables t ON ind.object_id = t.object_id " +
                    " where t.is_ms_shipped = 0 " +
                    " order by t.name, ind.name, ic.index_column_id"; 
            queryResult = session.createNativeQuery(queryText).list();
        }
        
        for (Object[] element : queryResult) {
            DbUtilitiesIndexesDTO record = new DbUtilitiesIndexesDTO(element);
            dbIndexInfo.add(record);
        }
        
        return dbIndexInfo;        
    }
    
}
