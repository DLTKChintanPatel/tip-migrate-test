
package com.tiptech.tipqadatamodel.util;

import org.hibernate.dialect.Dialect;
import org.hibernate.engine.jdbc.dialect.spi.DialectResolver;
import org.hibernate.engine.jdbc.dialect.spi.DialectResolutionInfo;

/**
 *
 * @author lgh
 */
public class TipCustomDialectResolver implements DialectResolver {
    @Override
    public Dialect resolveDialect(DialectResolutionInfo dri) {
        Dialect dialetc = null;
        
        String databaseName = dri.getDatabaseName();
        int databaseMajorVersion = dri.getDatabaseMajorVersion();
        System.out.println("TIPQA database type is : "+databaseName + " and its major version is :"+databaseMajorVersion);
        if ( databaseName.startsWith( "Microsoft SQL Server" ) ) {
            dialetc = new TipSqlServerDialect();
        }
        return dialetc;
    }
    
}
