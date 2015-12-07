package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.IpRecord;
import com.tiptech.tipqadatamodel.domain.IpTransact;
import java.math.BigDecimal;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class TransactionDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;

     public List<IpTransact> getTransactionList(String businessUnit, long ipsn) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpTransact.class);
        cr.add(Restrictions.eq("ipsn", ipsn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<IpTransact> ipTransactList = cr.list();
        return ipTransactList;
    }

    
    public BigDecimal getIpTransactionTotQty(String workOrder, String businessUnit, String operation, long stepOrder, long stepOrderSub) {
        StringBuilder sb = new StringBuilder(200);
        sb.append("select SUM(QUANTITY)  ");
        sb.append("	from IP_TRANSACT  ");
        sb.append("	where (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
        sb.append("	and ((MRP_STATUS = 'A') or (MRP_STATUS = 'S'))  ");
        sb.append("	and IPSN in (Select IPSN from IP_RECORD  ");
        sb.append("				  where (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
        sb.append("				  and (WORK_ORDER = :WORK_ORDER)  ");
        sb.append("				  and (OPERATION_CODE = :OPERATION_CODE)  ");
        sb.append("				  and (STEP_ORDER = :STEP_ORDER)  ");
        sb.append("				  and (STEP_ORDER_SUB = :STEP_ORDER_SUB)) ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("OPERATION_CODE", operation);
        query.setParameter("STEP_ORDER", stepOrder);
        query.setParameter("STEP_ORDER_SUB", stepOrderSub);

        BigDecimal quantity = (BigDecimal) query.uniqueResult();
        if (quantity == null) {
            quantity = new BigDecimal(0L);
        }
        return quantity;
    }

    public BigDecimal getSnTransHistDateCodeQty(String workOrder, String businessUnit, String operation, long stepOrder, long stepOrderSub) {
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
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("OPERATION", operation);
        query.setParameter("STEP_ORDER", stepOrder);
        query.setParameter("STEP_ORDER_SUB", stepOrderSub);

        BigDecimal dateCodeQty = (BigDecimal) query.uniqueResult();
        if (dateCodeQty == null) {
            dateCodeQty = new BigDecimal(0L);
        }
        return dateCodeQty;
    }

    public BigDecimal getSnTransHistScrappedSerialNumbers(String workOrder, String businessUnit, String operation) {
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
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("OPERATION", operation);

        BigDecimal scrapCount = (BigDecimal) query.uniqueResult();
        if (scrapCount == null) {
            scrapCount = new BigDecimal(0);
        }
        return scrapCount;
    }

}
