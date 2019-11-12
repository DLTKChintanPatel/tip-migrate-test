// LINT_TAG 25D4FCF680B8CD3256A453D46DAB4FB1502B8D2B7C97A7562D60E6FA8E0958D8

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
        } else if(databaseName.startsWith("Oracle")) {
            dialetc = new TipOracleDialect();
        }
        return dialetc;
    }
    
}
