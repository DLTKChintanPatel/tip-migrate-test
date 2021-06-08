// LINT_TAG D2E87117C8F91DF4B3154A3DE149C10C84EC59CE30A0F89CB46E43229618CC9A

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
