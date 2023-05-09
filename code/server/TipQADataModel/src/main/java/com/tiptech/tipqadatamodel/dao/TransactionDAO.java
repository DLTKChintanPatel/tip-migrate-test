// LINT_TAG 5041B6A9465A5B458B082848B7FA58C6BD64CC22F283670AA5D7782B36458349
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.IpTransact;
import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.domain.RiTransactHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

@Repository(value = "TransactionDAO")
@Transactional
public class TransactionDAO extends BaseDAO {

    public List<IpTransact> getTransactionList(String businessUnit, long ipsn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ipsn", ipsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<IpTransact> ipTransactList = queryList(IpTransact.class, conditions);
        return ipTransactList;
    }
    
    public List<RiTransact> getRiTransactionList(String businessUnit, long risn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "receiverNum", "SRC"+risn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<RiTransact> riTransactList = queryList(RiTransact.class, conditions);;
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
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("OPERATION_CODE", operation);
        query.setParameter("STEP_ORDER", stepOrder);
        query.setParameter("STEP_ORDER_SUB", stepOrderSub);
//      BigDecimal quantity = (BigDecimal) query.uniqueResult();
        Object result = (Number)query.uniqueResult();
        BigDecimal quantity = new BigDecimal(0L);
        if(result != null){
            quantity = new BigDecimal(result.toString());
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
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("OPERATION", operation);
        query.setParameter("STEP_ORDER", stepOrder);
        query.setParameter("STEP_ORDER_SUB", stepOrderSub);

//        BigDecimal dateCodeQty = (BigDecimal) query.uniqueResult();
        Object result = (Number)query.uniqueResult();
        BigDecimal dateCodeQty = new BigDecimal(0L);
        if (result != null) {
            dateCodeQty = new BigDecimal(result.toString());
        }
        return dateCodeQty;
    }
    
    public List<IpTransact> getIpTransactList(String businessUnit, List<Long> ipsnList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ipsn", ipsnList));
        List<IpTransact> list = queryList(IpTransact.class, conditions);
        if ( list == null ) {
            list = new ArrayList<>();
        }
        return list;
    }

    public IpTransact getIpTransact(long pk) {
        Session session = sessionFactory.getCurrentSession();
        return getIpTransact(session, pk);
    }

    public IpTransact getIpTransact(Session session, long pk) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<IpTransact> criteria = builder.createQuery(IpTransact.class);
        Root<IpTransact> root = criteria.from(IpTransact.class);

        final List<Predicate> predicates = new ArrayList<>(1);

        predicates.add(builder.equal(root.get("ipTransactPk"), pk));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<IpTransact> rlist = session.createQuery(criteria).getResultList();

        IpTransact response = null;
        if (!rlist.isEmpty()) {
            response = rlist.get(0);
        }
        return response;
    }

    public IpTransact getIpTransact(String businessUnit, long sn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ipTransactSn", sn));
        IpTransact ipTransact = querySingle(IpTransact.class, conditions);
        return ipTransact;
    }

    // Should only be used for non-serialized, which should have 1 row
    public IpTransact getIpTransactByIpsn(String businessUnit, long ipsn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ipsn", ipsn));
        IpTransact ipTransact = querySingle(IpTransact.class, conditions);
        return ipTransact;
    }
    
    public RiTransact getRiTransact(String businessUnit, long sn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "riTransactSn", sn));
        RiTransact riTransact = querySingle(RiTransact.class, conditions);
        return riTransact;
    }
    
    public RiTransact getRiTransactbySerial(String businessUnit, String beginningSn, String receiverNum) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "beginningSn", beginningSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "receiverNum", receiverNum));
        RiTransact riTransact = querySingle(RiTransact.class, conditions);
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
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("WORK_ORDER", workOrder);
        query.setParameter("OPERATION", operation);

//        BigDecimal scrapCount = (BigDecimal) query.uniqueResult();
        Object result = (Number)query.uniqueResult();
        BigDecimal scrapCount = new BigDecimal(result.toString());
        if (scrapCount == null) {
            scrapCount = BigDecimal.ZERO;
        }
        return scrapCount;
    }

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
    
    public List<Object[]> getTransectionList(String businessUnit, long ipsn, String workOrder) {
        StringBuilder sb = new StringBuilder(1000);
        sb.append("SELECT IP_TRANSACT.DATE_TRANSACT,\n" +
                    "  IP_TRANSACT.IP_TRANSACT_SN,\n" +
                    "  IP_TRANSACT.MRP_STATUS,\n" +
                    "  IP_TRANSACT.SERIAL_NUM,\n" +
                    "  IP_TRANSACT.CHILD_NCSN,\n" +
                    "  IP_TRANSACT.IP_TRANSACT_PK,\n" +
                    "  IP_TRANSACT.IPSN,\n" +
                    "  IP_TRANSACT.PART_NUMBER,\n" +
                    "  IP_TRANSACT.R_STATUS,\n" +
                    "  IP_TRANSACT.WHO_RESP,\n" +
                    "  IP_TRANSACT.BUSINESS_UNIT,\n" +
                    "  IP_TRANSACT.UID_CONFIRMED,\n" +
                    "  IP_TRANSACT.DATE_CONFIRMED,\n" +
                    "  IP_TRANSACT.WHO_CONFIRMED,\n" +
                    "  IP_TRANSACT.STORED_UID,\n" +
                    "  IP_TRANSACT.RAW_UID,\n" +
                    "  IP_TRANSACT.CONCATENATED_UID,\n" +
                    "  IP_TRANSACT.QUANTITY,\n" +
                    "  IP_TRANSACT.HEAT_CODE,\n" +
                    "  IP_TRANSACT.DATE_CODE,\n" +
                    "  IP_TRANSACT.LOT_CODE,\n" +
                    "  (SELECT\n" +
                    "    CASE\n" +
                    "      WHEN COUNT (*) = 0\n" +
                    "      THEN 'F'\n" +
                    "      ELSE 'T'\n" +
                    "    END\n" +
                    "  FROM SN_UPPER_LEVEL\n" +
                    "  WHERE (UL_PART_NUMBER = IP_TRANSACT.PART_NUMBER)\n");
                    if (!isNullorEmpty(workOrder)) {
                        sb.append("  AND (WORK_ORDER = :workOrder)\n");
                    }
                    sb.append("  AND ((IP_TRANSACT.SERIAL_NUM is null AND (UL_SERIAL_NUMBER is null or UL_SERIAL_NUMBER = '')) OR UL_SERIAL_NUMBER = IP_TRANSACT.SERIAL_NUM)\n" +
                    "  AND ((IP_TRANSACT.DATE_CODE is null AND (UL_DATE_CODE is null or UL_DATE_CODE = '')) OR UL_DATE_CODE = IP_TRANSACT.DATE_CODE)\n" +
                    "  AND ((IP_TRANSACT.LOT_CODE is null AND (UL_LOT_CODE is null or UL_LOT_CODE = '')) OR UL_LOT_CODE = IP_TRANSACT.LOT_CODE)\n" +
                    "  AND ((IP_TRANSACT.HEAT_CODE is null AND (UL_HEAT_CODE is null or UL_HEAT_CODE = '')) OR UL_HEAT_CODE = IP_TRANSACT.HEAT_CODE)\n" +
                    "  AND (BUSINESS_UNIT    = IP_TRANSACT.BUSINESS_UNIT)\n" +
                    "  AND (R_STATUS         = 'A')\n" +
                    "  ) AS CONFIG_CREATED\n" +
                    "FROM IP_TRANSACT IP_TRANSACT\n" +
                    "WHERE IP_TRANSACT.BUSINESS_UNIT = :BUSINESS_UNIT\n" +
                    "AND R_STATUS = 'A'\n"+
                    "AND IP_TRANSACT.IPSN            = :IPSN");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        if (!isNullorEmpty(workOrder)) {
            query.setParameter("workOrder", workOrder);
        }
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("IPSN", ipsn);
        List<Object[]> result = query.list();
        return result;
    }
    
    public void deleteIpTraceableElements(Session session, String businessUnit, long ipsn  ) throws Exception {
        StringBuilder sb = new StringBuilder( 256 );
        sb.append( "DELETE FROM IP_TRANSACT WHERE BUSINESS_UNIT = :businessUnit AND IPSN = :ipsn  " );
        NativeQuery query = session.createNativeQuery( sb.toString() );

        query.setParameter( "businessUnit", businessUnit );
        query.setParameter( "ipsn", ipsn );
        query.executeUpdate();
    }
    
//    public List<IpTransact> getIpTransactListByIp(String businessUnit, long ipsn) {
//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(IpTransact.class);
//        cr.add(Restrictions.eq("businessUnit", businessUnit));
//        cr.add(Restrictions.eq("ipsn", ipsn));
//        cr.add(Restrictions.eq("RStatus", "A"));
//        List<IpTransact> ipTransactList = cr.list();
//        return ipTransactList;
//    }
    
    public IpTransact getIpTransactListByIpAndTrace(String businessUnit, long ipsn, String serialNum, String lotCode, String heatCode, String dateCode) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ipsn", ipsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        if(!isNullorEmpty(serialNum)){
            conditions.add(new QueryCondition(ConditionType.EQ, "serialNum", serialNum));
        }
        if(!isNullorEmpty(lotCode)){
            conditions.add(new QueryCondition(ConditionType.EQ, "lotCode", lotCode));
        }
        if(!isNullorEmpty(heatCode)){
            conditions.add(new QueryCondition(ConditionType.EQ, "heatCode", heatCode));
        }
        if(!isNullorEmpty(dateCode)){
            conditions.add(new QueryCondition(ConditionType.EQ, "dateCode", dateCode));
        }
        IpTransact ipTransact = querySingle(IpTransact.class, conditions);
        return ipTransact;
    }
    
}
