// LINT_TAG B1316FB2AB63861961D0BC3BD439C49A771DDAB5F98536D75A60A243CF3CE723
package com.tiptech.tipqadatamodel.util;

//import org.hibernate.dialect.Oracle10gDialect;
import org.hibernate.dialect.Oracle12cDialect;
import org.hibernate.dialect.OracleDialect;

import java.sql.Types;

public class TipERPOracleDialect extends OracleDialect {

    private static final int NVARCHAR_MAX_LENGTH = 4000;

    public TipERPOracleDialect() {
        super();
//        registerColumnType(Types.INTEGER, "number($p,$s)");
//        registerColumnType(Types.BIGINT, "number($p,$s)");
//        registerColumnType(Types.DECIMAL, "number($p,$s)");
//        registerColumnType(Types.DOUBLE, "number($p,$s)");
//        registerColumnType(Types.TINYINT, "number($p,$s)");
//        registerColumnType(Types.SMALLINT, "number($p,$s)");
//        registerColumnType(Types.FLOAT, "number($p,$s)");
//        registerColumnType(Types.NUMERIC, "number($p,$s)");
//        registerColumnType(Types.BOOLEAN, "number($p,$s)");
//        registerColumnType(Types.REAL, "number($p,$s)");
//        registerColumnType(Types.CHAR, "VARCHAR2($l)");
//        //https://docs.oracle.com/en/database/oracle/oracle-database/19/jjdbc/JDBC-reference-information.html#GUID-7D2E4420-DC2D-4B0C-82E2-960EBE5CD9A7
//        //oracle JDBC Does not have connection type
////        registerColumnType(Types.LONGNVARCHAR, "VARCHAR2($l)");
////        registerColumnType(Types.LONGVARCHAR, "VARCHAR2($l)");
//        registerColumnType(Types.NCHAR, "VARCHAR2($l)");
//        registerColumnType(Types.NVARCHAR,NVARCHAR_MAX_LENGTH, "VARCHAR2($l)");
//        registerColumnType(Types.NVARCHAR, "CLOB");
//        registerColumnType(Types.VARCHAR, NVARCHAR_MAX_LENGTH, "VARCHAR2($l)");
//        registerColumnType(Types.VARCHAR, "CLOB");
//        registerColumnType(Types.VARCHAR, 1, "VARCHAR2($l)");
//        registerColumnType(Types.VARCHAR, 255, "VARCHAR2($l)");
//        registerColumnType(Types.DATE, "DATE");
//        registerColumnType(Types.TIMESTAMP, "DATE");
//        registerColumnType(Types.TIME, "DATE");
    }
}
