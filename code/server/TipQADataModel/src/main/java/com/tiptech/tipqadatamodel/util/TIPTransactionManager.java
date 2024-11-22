package com.tiptech.tipqadatamodel.util;


import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SessionFactory;
import org.springframework.orm.hibernate5.HibernateTransactionManager;
import org.springframework.transaction.TransactionDefinition;
import org.springframework.transaction.interceptor.RuleBasedTransactionAttribute;
import org.springframework.transaction.support.DefaultTransactionDefinition;


public class TIPTransactionManager extends HibernateTransactionManager {

    final static Logger logger = LogManager.getLogger(TIPTransactionManager.class);

    public TIPTransactionManager() {
        super();
    }

    public TIPTransactionManager(SessionFactory sessionFactory) {
       super(sessionFactory);
    }
    protected void doBegin(Object transaction, TransactionDefinition definition) {
        try {
            if (ConnectionStats.USED_DATABASE.equals( ConnectionStats.SUPPORTED_DATABASES.ORACLE) && definition.getIsolationLevel() != TransactionDefinition.ISOLATION_READ_COMMITTED) {
                // Oracle does not support isolation level READ_UNCOMMITTED
                DefaultTransactionDefinition customDefinition = new DefaultTransactionDefinition();
                PropertyHelper.copyProperties(definition, customDefinition);
                customDefinition.setIsolationLevel(TransactionDefinition.ISOLATION_READ_COMMITTED);
                super.doBegin(transaction, customDefinition);
            } else {
                super.doBegin(transaction, definition);
            }
        }catch (Exception e) {
            logger.error("Hibernate TransactionManager Error is : " + e.getMessage(), e);
            e.printStackTrace();
        }
    }
}
