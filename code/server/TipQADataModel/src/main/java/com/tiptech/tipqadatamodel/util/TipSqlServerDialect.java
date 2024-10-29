// LINT_TAG F967EA19363F19E4C9BEA6D10F3F60143846B05B9664213FFF522F5EAFE931D1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import java.sql.Types;

import org.hibernate.dialect.DatabaseVersion;
import org.hibernate.dialect.SQLServerDialect;
import org.hibernate.type.descriptor.jdbc.JdbcType;
import org.hibernate.type.descriptor.jdbc.spi.JdbcTypeRegistry;


/**
 *
 * @author lgh
 */

public class TipSqlServerDialect extends SQLServerDialect {

    public TipSqlServerDialect() {
        super(DatabaseVersion.make(15));
    }

    @Override
    public JdbcType resolveSqlTypeDescriptor(String columnTypeName,
                                             int jdbcTypeCode,
                                             int precision,
                                             int scale,
                                             JdbcTypeRegistry jdbcTypeRegistry) {


        switch ( jdbcTypeCode ) {
            case Types.CHAR:
                jdbcTypeRegistry.addDescriptor(new CustomCharJdbcType());
                break;
            case Types.NCHAR:
                jdbcTypeRegistry.addDescriptor(new CustomNCharJdbcType());
                break;
            case Types.VARCHAR:
                jdbcTypeRegistry.addDescriptor(new CustomVarcharJdbcType());
                break;
            case Types.NVARCHAR:
                jdbcTypeRegistry.addDescriptor(new CustomNVarCharJdbcType());   // converting character to string
                break;
                // https://discourse.hibernate.org/t/how-to-get-value-as-string-object-instead-of-character-object/8512/3
        }

        return super.resolveSqlTypeDescriptor(
                columnTypeName,
                jdbcTypeCode,
                precision,
                scale,
                jdbcTypeRegistry
        );
    }


    @Override
    public String columnType(int sqlTypeCode) {

        switch (sqlTypeCode) {
            case Types.BLOB:
                return "varbinary(MAX)";
            case Types.CLOB:
                return "nvarchar(MAX)";
            case Types.INTEGER:
            case Types.SMALLINT:
            case Types.TINYINT:
            case Types.BIGINT:
            case Types.DECIMAL:
            case Types.NUMERIC:
            case Types.DOUBLE:
            case Types.BOOLEAN:
            case Types.REAL:
                return "numeric($p,$s)";
            case Types.CHAR:
            case Types.NCHAR:
            case Types.VARCHAR:
            case Types.NVARCHAR:
                return "nvarchar($l)";
            case Types.LONGNVARCHAR:
            case Types.LONGVARCHAR:
                return "ntext";
            case Types.TIMESTAMP:
            case Types.TIME:
                return "datetime";
            default:
                return super.columnType(sqlTypeCode);
        }
    }

}
