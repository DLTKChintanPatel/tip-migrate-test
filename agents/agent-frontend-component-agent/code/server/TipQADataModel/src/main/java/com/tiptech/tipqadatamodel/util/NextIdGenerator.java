// LINT_TAG 34F8252771C3B9379EAD0ED1B37B54D72043628B1AE945399181CC54724530F7
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.domain.ZNextId;
import org.hibernate.StatelessSession;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;

public class NextIdGenerator {

    private final String tableName;
    private final String businessUnit;
    private final String fieldName;

    public NextIdGenerator ( String tableName, String businessUnit, String fieldName ) {
        this.tableName = tableName;
        this.businessUnit = businessUnit;
        this.fieldName = fieldName;
    }

    private ZNextId getZNextId (StatelessSession session) {
        StringBuilder sql = new StringBuilder(512);

        sql.append("SELECT \n");
        sql.append("Z_NEXT_ID_PK, \n");
        sql.append("TABLE_NAME, \n");
        sql.append("FIELD_NAME, \n");
        sql.append("NEXT_ID, \n");
        sql.append("BUSINESS_UNIT \n");
        sql.append("FROM Z_NEXT_ID \n");
        sql.append("WHERE Z_NEXT_ID.TABLE_NAME = :tableName \n");
        sql.append("AND Z_NEXT_ID.BUSINESS_UNIT = :businessUnit \n");
        sql.append("AND Z_NEXT_ID.FIELD_NAME = :fieldName \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("tableName", tableName);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("fieldName", fieldName);
        Object[] queryResponse = (Object[])query.uniqueResult();
        return queryResponse == null ? null : new ZNextId(queryResponse);
    }

    //JPC 3/11/16 ID#32092 Next ID needs to write to z_next_id as fast as possible after reading to 
    // avoid concurency issues with other threads and the delphi client. 
    // To do this it uses a stateless session which allows a nested session and quick 
    // write to the database. 
    public synchronized ZNextId getNext ( StatelessSession session, long anIncrement ) {
        ZNextId zNextId = null;
        Transaction tx = session.beginTransaction();
        tx.setTimeout( 10000 );
        try {
            zNextId = getZNextId(session);
            if ( zNextId == null ) {
                zNextId = new ZNextId( 0, tableName, fieldName, 1, businessUnit );
                session.insert( zNextId );
            } else {
                Long nextId = zNextId.getNextId();
                zNextId.setNextId( nextId + anIncrement );
                session.update( zNextId );
            }
            tx.commit();
        } catch ( Exception e ) {
            tx.rollback();
            throw e;
        } finally {
            session.close();
        }
        return zNextId;
    }
}
