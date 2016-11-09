/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import java.sql.Types;
import org.hibernate.dialect.SQLServer2008Dialect;
import org.hibernate.type.StringNVarcharType;

/**
 *
 * @author lgh
 */

public class TipSqlServerDialect extends SQLServer2008Dialect {
    
    public TipSqlServerDialect() {
        super();
        
        registerHibernateType(Types.NVARCHAR, StringNVarcharType.INSTANCE.getName());
        registerColumnType(Types.BLOB, "varbinary");
    }
}
