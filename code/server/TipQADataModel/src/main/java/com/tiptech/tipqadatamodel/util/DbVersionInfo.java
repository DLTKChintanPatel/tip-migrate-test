// LINT_TAG F04911333ADE901B65CF1E1FC789B3F67AE9039867BD19A2591B6F251791BA38
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import java.util.Arrays;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

/**
 *
 * @author Dhaivat
 */
@Component(value = "DbVersionInfo")
@Scope("singleton")
public class DbVersionInfo {
    
    final static Logger logger = LogManager.getLogger( DbVersionInfo.class );
    
    public String getDatabaeVersionInfo(Session session) {
        String dbVersionInfo = "";
        StringBuilder sql = new StringBuilder(256);
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("select * from v$version ");
            NativeQuery query = session.createNativeQuery(sql.toString());
            List<Object[]> qlist = query.list();
            for (Object item[] : qlist) {
                logger.debug(Arrays.toString(item));
                if(!(item[0] instanceof Object[])) {
                    dbVersionInfo = (String) item[0];
                    break;
                } else {
                    Object[] itemArr = (Object[])item[0];
                    dbVersionInfo = Arrays.toString(itemArr);
                    break;
                }
            }
        } else {
            sql.append("SELECT @@VERSION ");
            NativeQuery query = session.createNativeQuery(sql.toString());
            List<Object> queryResult = query.list();

            if (!isNull(queryResult)) {
                dbVersionInfo = (String) queryResult.get(0);
            }
        }

        return dbVersionInfo;
    }
}
