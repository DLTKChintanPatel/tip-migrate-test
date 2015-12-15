package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.IpRecord;
import com.tiptech.tipqadatamodel.domain.IpResult;
import com.tiptech.tipqadatamodel.domain.IpTransact;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import java.math.BigDecimal;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class TransactionDAO extends BaseDAO {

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

    public IpTransact getIpTransact(String businessUnit, long sn) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IpTransact.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("ipTransactSn", sn));
        IpTransact ipTransact = (IpTransact) cr.uniqueResult();
        return ipTransact;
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

    public void saveIpTransact(IpRecord ipRecord, List<String> serialList) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        for (String serial : serialList) {
            try {
                session = sessionFactory.openSession();
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                IpTransact ipTransact = new IpTransact();
                ipTransact.setIpsn(ipRecord.getIpsn());
                ipTransact.setBusinessUnit(ipRecord.getBusinessUnit());
                ipTransact.setQuantity(new BigDecimal(1L));
                ipTransact.setSerialNum(serial);
                ipTransact.setDateTransact(dateUtils.getCurrentDBDate());
                ipTransact.setUidConfirmed("F");
                ipTransact.setRStatus("A");
                ipTransact.setMrpStatus("O");

                ZNextId ipTransactNext = getNext("IP_TRANSACT", ipRecord.getBusinessUnit(), "IP_TRANSACT_SN", session);
                ipTransact.setIpTransactSn(ipTransactNext.getNextId());
                saveNext(ipTransactNext, session);
                session.save(ipTransact);
                if (!tx.wasCommitted()) {
                    tx.commit();
                }
                session.close();
            } catch (IllegalArgumentException e) {
                tx.rollback();
                session.close();
                Exception exception = new Exception(e);
                throw exception;
            }
        }
    }

    public void saveIpTransact(IpTransact ipTransact) throws Exception {
        Transaction tx = null;
        ZNextId ipTransactNext = null;
        Session session = sessionFactory.openSession();

        try {
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (ipTransact.getIpTransactSn() == 0)  {
                ipTransactNext = getNext("IP_TRANSACT", ipTransact.getBusinessUnit(), "IP_TRANSACT_SN", session);
                ipTransact.setIpTransactSn(ipTransactNext.getNextId());
                saveNext(ipTransactNext, session);
            }
            session.saveOrUpdate(ipTransact);
            if (!tx.wasCommitted()) {
                tx.commit();
            }
            session.close();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
        }
    }

}
