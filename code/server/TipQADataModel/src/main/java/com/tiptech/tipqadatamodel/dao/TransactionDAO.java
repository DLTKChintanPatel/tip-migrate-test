package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.IpTransact;
import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.domain.RiTransactHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import java.math.BigDecimal;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.resource.transaction.spi.TransactionStatus;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "TransactionDAO")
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
    
    public List<RiTransact> getRiTransactionList(String businessUnit, long risn) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiTransact.class);
        cr.add(Restrictions.eq("receiverNum", "SRC"+risn));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<RiTransact> riTransactList = cr.list();
        return riTransactList;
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
//      BigDecimal quantity = (BigDecimal) query.uniqueResult();
        Object result = (Number)query.uniqueResult();
        BigDecimal quantity = new BigDecimal(result.toString());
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

//        BigDecimal dateCodeQty = (BigDecimal) query.uniqueResult();
        Object result = (Number)query.uniqueResult();
        BigDecimal dateCodeQty = new BigDecimal(result.toString());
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
    
    public RiTransact getRiTransact(String businessUnit, long sn) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiTransact.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("riTransactSn", sn));
        RiTransact riTransact = (RiTransact) cr.uniqueResult();
        return riTransact;
    }
    
    public RiTransact getRiTransactbySerial(String businessUnit, String beginningSn, String receiverNum) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiTransact.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("beginningSn", beginningSn));
        cr.add(Restrictions.eq("receiverNum", receiverNum));
        RiTransact riTransact = (RiTransact) cr.uniqueResult();
        return riTransact;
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

//        BigDecimal scrapCount = (BigDecimal) query.uniqueResult();
        Object result = (Number)query.uniqueResult();
        BigDecimal scrapCount = new BigDecimal(result.toString());
        if (scrapCount == null) {
            scrapCount = new BigDecimal(0);
        }
        return scrapCount;
    }

/*    
    public void saveIpTransact(IpRecord ipRecord, List<IpTransact> serialList) throws Exception {
        Transaction tx = null;
        Session session = null;
        for (IpTransact serial : serialList) {
            try {
                session = sessionFactory.openSession();
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                ZNextId ipTransactNext = getNext("IP_TRANSACT", ipRecord.getBusinessUnit(), "IP_TRANSACT_SN", session);
                serial.setIpTransactSn(ipTransactNext.getNextId());
                
                saveNext(ipTransactNext, session);
                session.save(serial);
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
*/
    public void saveIpTransact(IpTransact ipTransact) throws Exception {
        Transaction tx = null;
        ZNextId ipTransactNext = null;
        Session session = sessionFactory.openSession();

        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (ipTransact.getIpTransactSn() == 0)  {
                ipTransactNext = getNext("IP_TRANSACT", ipTransact.getBusinessUnit(), "IP_TRANSACT_SN");
                ipTransact.setIpTransactSn(ipTransactNext.getNextId());
            }
            session.saveOrUpdate(ipTransact);
            tx.commit(); 
//            if (!((tx.getStatus()) != TransactionStatus.COMMITTED)) {
//                tx.commit();
//            }
            session.close();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
        }
    }
    
    public void saveSiTransact(RiTransact riTransact) throws Exception {
        Transaction tx = null;
        ZNextId riTransactNext = null;
        Session session = sessionFactory.openSession();

        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (riTransact.getRiTransactSn() == 0)  {
                riTransactNext = getNext("RI_TRANSACT", riTransact.getBusinessUnit(), "RI_TRANSACT_SN");
                riTransact.setRiTransactSn(riTransactNext.getNextId());
            }
            RiTransactHist riTransactHist = new RiTransactHist();
            BeanUtils.copyProperties(riTransact, riTransactHist);
            session.save(riTransactHist);
            session.saveOrUpdate(riTransact);
            tx.commit(); 
//            if (!((tx.getStatus()) != TransactionStatus.COMMITTED)) {
//                tx.commit();
//            }
            session.close();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
        }
    }

}
