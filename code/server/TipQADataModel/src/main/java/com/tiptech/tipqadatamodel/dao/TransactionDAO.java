package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SnSetup;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class TransactionDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public Long getSnTransHistDateCodeQty(String workOrder, String businessUnit, String operation, long stepOrder, long stepOrderSub) {
        StringBuilder sb = new StringBuilder(200);
        sb.append("SELECT SUM(DATE_CODE_QUANTITY) as DATE_CODE_QUANTITY_SUM ");
        sb.append("	from SN_TRANS_HIST  ");
        sb.append("	where (WORK_ORDER = :WORK_ORDER)  ");
        sb.append("	and (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
        sb.append("	and (DEFECTNUM = '0')  ");
        sb.append("	and (OPERATION = :OPERATION)  ");
        sb.append("	and (STEP_ORDER = :STEP_ORDER)  ");
        sb.append("	and (STEP_ORDER_SUB = :STEP_ORDER_SUB) ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.addEntity(SnSetup.class);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("OPERATION", operation);
        query.setParameter("STEP_ORDER", stepOrder);
        query.setParameter("STEP_ORDER_SUB", stepOrderSub);

        Long dateCodeQty = (Long) query.uniqueResult();
        return dateCodeQty;
    }

    public Long getSnTransHistScrappedSerialNumbers(String workOrder, String businessUnit, String operation) {
        StringBuilder sb = new StringBuilder(200);
        sb.append("select count(distinct SERIALNUM) ");
        sb.append("from SN_TRANS_HIST  ");
        sb.append("where (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
        sb.append("  and (OPERATION = :OPERATION)  ");
        sb.append("  and SERIALNUM in (SELECT SERIALNUM  ");
        sb.append("		         from G_SERIAL_ASSIGN  ");
        sb.append("			where BUSINESS_UNIT = :BUSINESS_UNIT  ");
        sb.append("			  and WORK_ORDER = :WORK_ORDER) ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.addEntity(SnSetup.class);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("OPERATION", operation);

        Long scrapCount = (Long) query.uniqueResult();
        return scrapCount;
    }

}
