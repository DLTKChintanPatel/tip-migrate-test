// LINT_TAG 9912AB71B2C04AEBA8AF7A922DABEA6FAB6D35BD098168425BF8C0C07562FD7D

package com.tiptech.convertriresult.util;

import org.hibernate.dialect.Dialect;
import org.hibernate.engine.jdbc.dialect.spi.DialectResolutionInfo;
import org.hibernate.engine.jdbc.dialect.spi.DialectResolver;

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
        } else if(databaseName.startsWith("Oracle")) {
            dialetc = new TipOracleDialect();
        }
        return dialetc;
    }
    
}
