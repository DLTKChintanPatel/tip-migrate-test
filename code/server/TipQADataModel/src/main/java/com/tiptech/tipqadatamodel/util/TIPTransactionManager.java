package com.tiptech.tipqadatamodel.util;


import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SessionFactory;
import org.springframework.orm.hibernate5.HibernateTransactionManager;
import org.springframework.transaction.TransactionDefinition;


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
            super.doBegin(transaction, definition);
        }catch (Exception e) {
            logger.error("Hibernate TransactionManager Error is : " + e.getMessage(), e);
            e.printStackTrace();
        }
    }
}
