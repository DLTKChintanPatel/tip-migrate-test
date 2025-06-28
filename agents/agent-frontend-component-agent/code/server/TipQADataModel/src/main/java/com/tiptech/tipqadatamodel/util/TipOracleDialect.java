// LINT_TAG B1316FB2AB63861961D0BC3BD439C49A771DDAB5F98536D75A60A243CF3CE723
package com.tiptech.tipqadatamodel.util;

import java.sql.Types;
import org.hibernate.dialect.OracleDialect;
import org.hibernate.type.descriptor.jdbc.JdbcType;
import org.hibernate.type.descriptor.jdbc.spi.JdbcTypeRegistry;

public class TipOracleDialect extends OracleDialect {
        
    private static final int NVARCHAR_MAX_LENGTH = 4000;
    
    public TipOracleDialect() {
        super();

    }

    @Override
    public JdbcType resolveSqlTypeDescriptor(String columnTypeName,
                                             int jdbcTypeCode,
                                             int precision,
                                             int scale,
                                             JdbcTypeRegistry jdbcTypeRegistry) {


        CustomNVarCharJdbcType customNVarcharJdbctype = new CustomNVarCharJdbcType();
        CustomVarcharJdbcType customVarcharJdbcType = new CustomVarcharJdbcType();

        switch ( jdbcTypeCode ) {

            case Types.NVARCHAR:
                jdbcTypeRegistry.addDescriptor(customNVarcharJdbctype);
                break;
            case Types.VARCHAR:
                jdbcTypeRegistry.addDescriptor(customVarcharJdbcType);
                break;
            case Types.INTEGER:
            case Types.NUMERIC:
                 return jdbcTypeRegistry.getDescriptor(3); // Converting to BigDecimal.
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
            case Types.INTEGER:
            case Types.BIGINT:
            case Types.DECIMAL:
            case Types.DOUBLE:
            case Types.TINYINT:
            case Types.SMALLINT:
            case Types.FLOAT:
            case Types.NUMERIC:
            case Types.BOOLEAN:
            case Types.REAL:
                return "number($p,$s)";
            case Types.CHAR:
            case Types.NCHAR:
            case Types.NVARCHAR:
            case Types.VARCHAR:
                return "VARCHAR2($l)";
            case Types.DATE:
            case Types.TIMESTAMP:
            case Types.TIME:
                return "DATE";
            default:
                return super.columnType(sqlTypeCode);
        }
    }
}
