// LINT_TAG C78A183FC71778A886283F9CEFD461628341FCB6A022CA6212012737E178213B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import java.sql.Types;
import org.hibernate.dialect.SQLServer2012Dialect;
import org.hibernate.type.StringNVarcharType;

/**
 *
 * @author lgh
 */

public class TipSqlServerDialect extends SQLServer2012Dialect {
    
    private static final int NVARCHAR_MAX_LENGTH = 4000; // from SQLServer2008Dialect
    
    public TipSqlServerDialect() {
        super();
        
        registerHibernateType(Types.NVARCHAR, StringNVarcharType.INSTANCE.getName());
        registerColumnType(Types.BLOB, "varbinary");
        registerColumnType(Types.CLOB, "nvarchar(MAX)");
        registerColumnType(Types.INTEGER, "numeric($p,$s)");
        registerColumnType(Types.SMALLINT, "numeric($p,$s)");
        registerColumnType(Types.TINYINT, "numeric($p,$s)");
        registerColumnType(Types.BIGINT, "numeric($p,$s)");
        registerColumnType(Types.DECIMAL, "numeric($p,$s)");
        registerColumnType(Types.DOUBLE, "numeric($p,$s)");
        registerColumnType(Types.FLOAT, "numeric($p,$s)");
        registerColumnType(Types.NUMERIC, "numeric($p,$s)");
        registerColumnType(Types.BOOLEAN, "numeric($p,$s)");
        registerColumnType(Types.REAL, "numeric($p,$s)");
        registerColumnType(Types.CHAR, "nvarchar($l)");
        registerColumnType(Types.LONGNVARCHAR, "nvarchar($l)");
        registerColumnType(Types.LONGVARCHAR, "nvarchar($l)");
        registerColumnType(Types.NCHAR, "nvarchar($l)");
        registerColumnType(Types.NVARCHAR, "nvarchar(MAX)");
        registerColumnType(Types.NVARCHAR, NVARCHAR_MAX_LENGTH, "nvarchar($l)");
        registerColumnType(Types.VARCHAR, "nvarchar(MAX)");
        registerColumnType(Types.VARCHAR, NVARCHAR_MAX_LENGTH, "nvarchar($l)");
        registerColumnType(Types.VARCHAR, 1, "nvarchar($l)");
        registerColumnType(Types.VARCHAR, 255, "nvarchar($l)");
        registerColumnType(Types.DATE, "datetime");
        registerColumnType(Types.TIMESTAMP, "datetime");
        registerColumnType(Types.TIME, "datetime");
    }
}
