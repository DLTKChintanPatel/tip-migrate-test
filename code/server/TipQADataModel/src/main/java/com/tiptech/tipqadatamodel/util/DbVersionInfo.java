// LINT_TAG AFD519CB53CE2B32F5072CEC5E2C6DACACBC1F8CE75FD2787751FDD8EC3F390B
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
        String dbVersionInfo = "Un Available";
        StringBuilder sql = new StringBuilder(256);
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("select * from v$version ");
            NativeQuery query = session.createNativeQuery(sql.toString());
            List<Object> qlist = query.list();
            for (Object objItem : qlist) {
                logger.debug("The database return value is :" + objItem);
                if (objItem instanceof Arrays) {
                    Object[] item = ((Object[]) objItem);
                    logger.debug(Arrays.toString(item));
                    if (!(item[0] instanceof Object[])) {
                        dbVersionInfo = (String) item[0];
                        break;
                    } else {
                        Object[] itemArr = (Object[]) item[0];
                        dbVersionInfo = Arrays.toString(itemArr);
                        break;
                    }
                } else if (objItem instanceof String) {
                    dbVersionInfo = (String) objItem;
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
