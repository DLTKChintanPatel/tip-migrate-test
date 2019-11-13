// LINT_TAG B55AE85F0943AB2FB0729A45BF7B373F6A3FCCA63C67689A56503B76DC814FE0
package com.tiptech.tipqadatamodel.util;

import java.sql.Types;
import org.hibernate.dialect.Oracle12cDialect;

public class TipOracleDialect extends Oracle12cDialect {
        
    private static final int NVARCHAR_MAX_LENGTH = 4000;
    
    public TipOracleDialect() {
        super();
        registerColumnType(Types.INTEGER, "number($p,$s)");
        registerColumnType(Types.BIGINT, "number($p,$s)");
        registerColumnType(Types.DECIMAL, "number($p,$s)");
        registerColumnType(Types.DOUBLE, "number($p,$s)");
        registerColumnType(Types.TINYINT, "number($p,$s)");
        registerColumnType(Types.SMALLINT, "number($p,$s)");
        registerColumnType(Types.FLOAT, "number($p,$s)");
        registerColumnType(Types.NUMERIC, "number($p,$s)");
        registerColumnType(Types.BOOLEAN, "number($p,$s)");
        registerColumnType(Types.REAL, "number($p,$s)");
        registerColumnType(Types.CHAR, "VARCHAR2($l)");
        registerColumnType(Types.LONGNVARCHAR, "VARCHAR2($l)");
        registerColumnType(Types.LONGVARCHAR, "VARCHAR2($l)");
        registerColumnType(Types.NCHAR, "VARCHAR2($l)");
        registerColumnType(Types.NVARCHAR,NVARCHAR_MAX_LENGTH, "VARCHAR2($l)");
        registerColumnType(Types.NVARCHAR, "CLOB");
        registerColumnType(Types.VARCHAR, NVARCHAR_MAX_LENGTH, "VARCHAR2($l)");
        registerColumnType(Types.VARCHAR, "CLOB");
        registerColumnType(Types.VARCHAR, 1, "VARCHAR2($l)");
        registerColumnType(Types.VARCHAR, 255, "VARCHAR2($l)");
        registerColumnType(Types.DATE, "DATE");
        registerColumnType(Types.TIMESTAMP, "DATE");
        registerColumnType(Types.TIME, "DATE");
    }
}
