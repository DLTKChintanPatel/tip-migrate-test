// LINT_TAG F967EA19363F19E4C9BEA6D10F3F60143846B05B9664213FFF522F5EAFE931D1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import java.sql.Types;
import java.util.Objects;
//import org.hibernate.dialect.SQLServer2012Dialect;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.boot.model.FunctionContributions;
import org.hibernate.boot.model.TypeContributions;
import org.hibernate.dialect.AbstractTransactSQLDialect;
import org.hibernate.dialect.DatabaseVersion;
import org.hibernate.dialect.SQLServer2008Dialect;
import org.hibernate.dialect.SQLServer2016Dialect;
import org.hibernate.dialect.SQLServerDialect;
import org.hibernate.dialect.SimpleDatabaseVersion;
import org.hibernate.service.ServiceRegistry;
import org.hibernate.type.SqlTypes;
import org.hibernate.type.StandardBasicTypes;
import org.hibernate.type.descriptor.jdbc.JdbcType;
import org.hibernate.type.descriptor.jdbc.spi.JdbcTypeRegistry;
import org.hibernate.type.descriptor.sql.internal.ArrayDdlTypeImpl;
import org.hibernate.type.descriptor.sql.internal.CapacityDependentDdlType;
import org.hibernate.type.descriptor.sql.internal.DdlTypeImpl;
import org.hibernate.type.descriptor.sql.spi.DdlTypeRegistry;
//import org.hibernate.type.StringNVarcharType;
import org.hibernate.type.descriptor.sql.spi.*;
import com.microsoft.sqlserver.jdbc.SQLServerDriver;
import org.hibernate.type.descriptor.jdbc.JdbcType;

/**
 *
 * @author lgh
 */

public class TipSqlServerDialect extends SQLServerDialect {
    
    private static final int NVARCHAR_MAX_LENGTH = 4000; // from SQLServer2008Dialect

    public TipSqlServerDialect() {
        super(DatabaseVersion.make(15));
    }

    @Override
    public JdbcType resolveSqlTypeDescriptor(String columnTypeName,
                                             int jdbcTypeCode,
                                             int precision,
                                             int scale,
                                             JdbcTypeRegistry jdbcTypeRegistry) {


        CustomJdbcType customNVarcharJdbctype = new CustomJdbcType();

        switch ( jdbcTypeCode ) {

            case Types.CHAR:
            case Types.NCHAR:
            case Types.NVARCHAR:
            case Types.VARCHAR:
                jdbcTypeRegistry.addDescriptor(customNVarcharJdbctype);
                break;
        }

        return super.resolveSqlTypeDescriptor(
                columnTypeName,
                jdbcTypeCode,
                precision,
                scale,
                jdbcTypeRegistry
        );
    }


}
