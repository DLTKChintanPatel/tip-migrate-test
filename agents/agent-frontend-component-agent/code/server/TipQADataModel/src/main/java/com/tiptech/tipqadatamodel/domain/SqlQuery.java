// LINT_TAG 65DD5ECF56E4FAAE7923ADC5793048F6674022ADA4035CC6CBC5A1A091E42E3A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.Serializable;

import java.sql.Clob;
import java.sql.SQLException;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 *
 * @author prashant
 */
@JsonIgnoreProperties(ignoreUnknown = true)
public class SqlQuery implements Serializable {
    
    final static Logger logger = LogManager.getLogger(SqlQuery.class);
    
    @JsonProperty("queryName")
    String queryName;
    
    @JsonProperty("queryCondition")
    List<SqlQueryCondition> queryConditions;
    
    private SqlQuery() {}
    
    public static SqlQuery getSqlQuery(String jsonQuery) {
        try {
            return new ObjectMapper().readValue(jsonQuery, SqlQuery.class);
        } catch (IOException e) {
            logger.warn(String.format("Ërror creating SqlQuery object from json : %s ", jsonQuery), e);
            return new SqlQuery();
        }
    }
    
    public static String getJsonQuery(SqlQuery sqlQuery) {
        try {
        return new ObjectMapper().writeValueAsString(sqlQuery);
        } catch (JsonProcessingException e) {
            logger.warn("Error converting Object to json " + sqlQuery, e);
            return new String();
        }
    }

    public static String getJsonQuery(Clob clob) {
        
        try (BufferedReader br = new BufferedReader(clob.getCharacterStream())) {
            StringBuilder sb = new StringBuilder((int)clob.length());
            String line;
            while(null != (line = br.readLine())) {
                sb.append(line);
            }
            return sb.toString();
        } catch (IOException | SQLException e) {
            
        }        
        return new String();
    }
    
    @Override
    public String toString() {
        return "SqlQuery{" + "queryName=" + queryName + ", queryConditions=" + queryConditions + '}';
    }
    
    
}
