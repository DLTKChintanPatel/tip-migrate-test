// LINT_TAG F967EA19363F19E4C9BEA6D10F3F60143846B05B9664213FFF522F5EAFE931D1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import java.sql.Types;
//import org.hibernate.dialect.SQLServer2012Dialect;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.boot.model.FunctionContributions;
import org.hibernate.dialect.SQLServerDialect;
import org.hibernate.type.SqlTypes;
import org.hibernate.type.StandardBasicTypes;
import org.hibernate.type.descriptor.jdbc.JdbcType;
import org.hibernate.type.descriptor.jdbc.spi.JdbcTypeRegistry;
//import org.hibernate.type.StringNVarcharType;

/**
 *
 * @author lgh
 */

public class TipSqlServerDialect extends SQLServerDialect {
    
    private static final int NVARCHAR_MAX_LENGTH = 4000; // from SQLServer2008Dialect
    
    public TipSqlServerDialect() {
        super();
        
//         registerHibernateType(Types.NVARCHAR, StandardBasicTypes.StringNVarcharType.INSTANCE.getName());
//        registerColumnType(Types.BLOB, "varbinary(MAX)");
//        registerColumnType(Types.CLOB, "nvarchar(MAX)");
//        registerColumnType(Types.INTEGER, "numeric($p,$s)");
//        registerColumnType(Types.SMALLINT, "numeric($p,$s)");
//        registerColumnType(Types.TINYINT, "numeric($p,$s)");
//        registerColumnType(Types.BIGINT, "numeric($p,$s)");
//        registerColumnType(Types.DECIMAL, "numeric($p,$s)");
//        registerColumnType(Types.DOUBLE, "numeric($p,$s)");
//        registerColumnType(Types.NUMERIC, "numeric($p,$s)");
//        registerColumnType(Types.BOOLEAN, "numeric($p,$s)");
//        registerColumnType(Types.REAL, "numeric($p,$s)");
//        registerColumnType(Types.CHAR, "nvarchar($l)");
//        registerColumnType(Types.LONGNVARCHAR, "ntext");
//        registerColumnType(Types.LONGVARCHAR, "ntext");
//        registerColumnType(Types.NCHAR, "nvarchar($l)");
//        registerColumnType(Types.NVARCHAR, "nvarchar(MAX)");
//        registerColumnType(Types.NVARCHAR, NVARCHAR_MAX_LENGTH, "nvarchar($l)");
//        registerColumnType(Types.VARCHAR, "nvarchar(MAX)");
//        registerColumnType(Types.VARCHAR, NVARCHAR_MAX_LENGTH, "nvarchar($l)");
//        registerColumnType(Types.VARCHAR, 1, "nvarchar($l)");
//        registerColumnType(Types.VARCHAR, 255, "nvarchar($l)");
//        registerColumnType(Types.TIMESTAMP, "datetime");
//        registerColumnType(Types.TIME, "datetime");


    }

//    @Override
//    public JdbcType resolveSqlTypeDescriptor(String columnTypeName,
//                                             int jdbcTypeCode,
//                                             int precision,
//                                             int scale,
//                                             JdbcTypeRegistry jdbcTypeRegistry) {
//
//
//        switch ( jdbcTypeCode ) {
//            case Types.FLOAT:
//                jdbcTypeCode = Types.DOUBLE;
//                break;
//            case Types.TINYINT:
//            case Types.INTEGER:
//            case Types.DECIMAL:
//                jdbcTypeCode = Types.BIGINT;
//                break;
//            case Types.CHAR:
//            case Types.NVARCHAR:
//                jdbcTypeCode = StandardBasicTypes.STRING.getSqlTypeCode();
//                break;
//        }
//
//        return super.resolveSqlTypeDescriptor(
//                columnTypeName,
//                jdbcTypeCode,
//                precision,
//                scale,
//                jdbcTypeRegistry
//        );
//    }

    @Override
    public String columnType(int sqlTypeCode) {
        String columnType = "";

        switch (sqlTypeCode) {
            case Types.CHAR:
                columnType = "nvarchar(MAX)";
                break;
            case Types.NVARCHAR:
                columnType = "nvarchar(MAX)";
                break;

        }

        return columnType;

    }
}
