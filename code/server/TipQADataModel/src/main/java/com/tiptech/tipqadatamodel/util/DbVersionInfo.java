// LINT_TAG D86123CD268B8D4A90C2FF65D59171E85E3F525C765CA9486753CFA7BD0C7018
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import java.util.List;
import static java.util.Objects.isNull;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

/**
 *
 * @author Dhaivat
 */
@Component(value = "DbVersionInfo")
@Scope("singleton")
public class DbVersionInfo {
    

    
    public String getDatabaeVersionInfo(Session session){
        String dbVersionInfo = "";
        StringBuilder sql = new StringBuilder(256);
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sql.append( "select * from v$version " );
            SQLQuery query = session.createSQLQuery(sql.toString());
            List<Object[]> queryResult = query.list();
            
            if(!isNull(queryResult)){
                dbVersionInfo = (String)queryResult.get(0)[0];
            }
        }
        else{
            sql.append( "SELECT @@VERSION " );
            SQLQuery query = session.createSQLQuery(sql.toString());
            List<Object> queryResult = query.list();
            
            if(!isNull(queryResult)){
                dbVersionInfo = (String)queryResult.get(0);
            }
        }
        
        return dbVersionInfo;
    }
}
