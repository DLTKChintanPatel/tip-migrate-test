// LINT_TAG 3005C52EF9A63D9E48D2E7628B753757DC1660E8CDBE6D92B956389FBBD1B610
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSkillLevelOverride;
import com.tiptech.tipqadatamodel.domain.ReceiverResult;
import com.tiptech.tipqadatamodel.domain.RiNumResult;
import com.tiptech.tipqadatamodel.domain.RiResult;
import com.tiptech.tipqadatamodel.domain.RiResultAudit;
import com.tiptech.tipqadatamodel.domain.RiSrcResult;
import com.tiptech.tipqadatamodel.domain.RiSrcResultAudit;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Anand
 */
@Repository(value = "RiResultDAO")
public class RiResultDAO extends BaseDAO {
    
    @Transactional
    public void saveRiResult(RiSrcResult riResult) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(riResult);

            RiSrcResultAudit riResultAudit = new RiSrcResultAudit();
            BeanUtils.copyProperties(riResult, riResultAudit);
            riResultAudit.setRevisionDate(utilDAO.getCurrentUTCDate());
            session.save(riResultAudit);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
     
    @Transactional
    public List<RiSrcResult> getRiSrcResultList(String businessUnit, long risn) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "srcsn", risn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<RiSrcResult> riResultList = queryList(RiSrcResult.class, conditions, session);
        return riResultList;

    }

    @Transactional
    public RiSrcResult getRiSrcResult(String businessUnit, long risn, String critCode) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "srcsn", risn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        RiSrcResult riResultList = querySingle(session, RiSrcResult.class, conditions);
        return riResultList;
    }

    public List<RiNumResult> getRiNumResults(Session session, Long risn, String businessUnit, String critCode, Long critSn) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiNumResult> criteria = builder.createQuery(RiNumResult.class);
        Root<RiNumResult> root = criteria.from(RiNumResult.class);
        final List<Predicate> predicates = new ArrayList<>(5);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("risn"), risn));
        predicates.add(builder.equal(root.get("critCode"), critCode));
        predicates.add(builder.equal(root.get("RStatus"), "A"));
        if(critSn == null) {
            predicates.add(builder.isNull(root.get("critSn")));
        } else {
            predicates.add(builder.equal(root.get("critSn"), critSn));
        }
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(root.get("piece")), builder.asc(root.get("serialNum")));
        List<RiNumResult> response = session.createQuery(criteria).getResultList();
        return response;
    }

    @Transactional
    public List<RiNumResult> getRiNumResults(long risn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiNumResult> criteria = builder.createQuery(RiNumResult.class);
        Root<RiNumResult> root = criteria.from(RiNumResult.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("risn"), risn));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<RiNumResult> list = session.createQuery(criteria).getResultList();

        return list;
    }
    
    public RiNumResult getRiNumResultForImport ( RiNumResult request) {
        StringBuilder sb = new StringBuilder( 256 );
        sb.append( "SELECT RI_NUM_RESULT.* \n" );
        sb.append( "FROM RI_NUM_RESULT WHERE R_STATUS = 'A'\n" );
	sb.append( "AND (CRIT_CODE = :critCode)\n" ); 
	sb.append( "AND CRIT_TYPE = 'S'\n" );
        sb.append( "AND (RISN = :risn)\n" );
        
        if ( request.getCritSn() != null ) {
            sb.append( "AND (CRIT_SN = :critSn)\n" );
        }
        if ( !isNullorEmpty( request.getSerialNum() ) ) {
            sb.append( "AND (SERIAL_NUM = :serialNum)\n" );
        }
        if ( !isNullorEmpty( request.getPiece() ) ) {
            sb.append( "AND (PIECE = :piece)\n" );
        }
        if ( !isNullorEmpty( request.getMeasurementType() ) ) {
            sb.append( "AND (MEASUREMENT_TYPE = :measurementType)\n" );
        }
        sb.append( "AND (BUSINESS_UNIT = :businessUnit)\n" );
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( RiNumResult.class );
                
        query.setParameter( "businessUnit", request.getBusinessUnit() );
	query.setParameter( "critCode", request.getCritCode() );
        query.setParameter( "risn", request.getRisn() );
        if ( request.getCritSn() != null ) {
            query.setParameter( "critSn", request.getCritSn() );
        }
        if ( !isNullorEmpty( request.getSerialNum() ) ) {
            query.setParameter( "serialNum", request.getSerialNum() );
        }
        if ( !isNullorEmpty( request.getPiece() ) ) {
            query.setParameter( "piece", request.getPiece() );
        }
        if ( !isNullorEmpty( request.getMeasurementType() ) ) {
            query.setParameter( "measurementType", request.getMeasurementType() );
        }
        RiNumResult response = (RiNumResult) query.uniqueResult();
                
        return response;
    }

    @Transactional
    public List<RiResult> getRiResultList(String businessUnit, Long risn) {
        Session session = sessionFactory.getCurrentSession();
        return getRiResultList(session, businessUnit, risn);
    }

    public List<RiResult> getRiResultList(Session session, String businessUnit, Long risn) {
        List<RiResult> response = new ArrayList<>();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiResult> criteria = builder.createQuery(RiResult.class);
        Root<RiResult> root = criteria.from(RiResult.class);
        criteria.select(root).where(builder.equal(root.get("businessUnit"), businessUnit), builder.equal(root.get("risn"), risn));
        criteria.select(root).orderBy(builder.asc(root.get("critGroupOrder")), builder.asc(root.get("critCodeOrder")));
        response = session.createQuery(criteria).getResultList();
        return response;
    }

    public List<RiSrcResult> getRiSrcResultList(Session session, String businessUnit, Long risn) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "srcsn", risn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC,"critGroupOrder"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC,"critCodeOrder"));
        List<RiSrcResult> response = queryList(RiSrcResult.class, conditions, orders, session);
        return response;
    }

    @Transactional
    public RiNumResult getRiNumResult(String businessUnit, long numResultSn) {
        List<RiNumResult> inter = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiNumResult> criteria = builder.createQuery(RiNumResult.class);
        Root<RiNumResult> root = criteria.from(RiNumResult.class);
        criteria.select(root).where(builder.equal(root.get("businessUnit"), businessUnit), builder.equal(root.get("numResultSn"), numResultSn));
        inter = session.createQuery(criteria).getResultList();
        if(inter.size() > 0) {
            return inter.get(0);
        }
        return null;
    }

    @Transactional
    public RiNumResult getRiNumResult(long riNumResultPk) {
        Session session = sessionFactory.getCurrentSession();
        return getRiNumResult(session, riNumResultPk);
    }

    public RiNumResult getRiNumResult(Session session, long riNumResultPk) {
        List<RiNumResult> inter = new ArrayList<>();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiNumResult> criteria = builder.createQuery(RiNumResult.class);
        Root<RiNumResult> root = criteria.from(RiNumResult.class);
        criteria.select(root).where(builder.equal(root.get("riNumResultPk"), riNumResultPk));
        inter = session.createQuery(criteria).getResultList();
        if(inter.size() > 0) {
            return inter.get(0);
        }
        return null;
    }

    @Transactional
    public RiResult getRiResult(long pk) {
        Session session = sessionFactory.getCurrentSession();
        return getRiResult(session, pk);
    }

    public RiResult getRiResult(Session session, long pk) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiResult> criteria = builder.createQuery(RiResult.class);
        Root<RiResult> root = criteria.from(RiResult.class);
        criteria.select(root).where(builder.equal(root.get("riResultPk"), pk));
        List<RiResult> riList = session.createQuery(criteria).getResultList();
        if(riList.isEmpty()) {
            return null;
        }
        return riList.get(0);
    }

    @Transactional
    public RiSrcResult getRiSrcResult(long pk) {
        Session session = sessionFactory.getCurrentSession();
        return getRiSrcResult(session, pk);
    }

    public RiSrcResult getRiSrcResult(Session session, long pk) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiSrcResult> criteria = builder.createQuery(RiSrcResult.class);
        Root<RiSrcResult> root = criteria.from(RiSrcResult.class);
        criteria.select(root).where(builder.equal(root.get("riSrcResultPk"), pk));
        List<RiSrcResult> riList = session.createQuery(criteria).getResultList();
        if(riList.isEmpty()) {
            return null;
        }
        return riList.get(0);
    }
    
    @Transactional
    public RiResult getRiResult(String businessUnit, long risn, String critCode, long critSn, String critType) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "risn", risn));
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "critSn", critSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "critType", critType));

        RiResult riResult = querySingle(session, RiResult.class, conditions);
        return riResult;
    }

    @Transactional
    public void updateRiNumResult(RiNumResult riNumResult, String loginId) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        updateRiNumResult(session, riNumResult, loginId);
    }

    public void updateRiNumResult(Session session, RiNumResult riNumResult, String loginId) throws Exception {
        riNumResult.setWhoModified(loginId);
        Date now = dateUtils.getCurrentUTCDate();
        riNumResult.setDateModified(now);
        session.update(riNumResult);
    }

    @Transactional
    public void saveRiResult(RiResult riResult) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        saveRiResult(session, riResult);
    }

    public void saveRiResult(Session session, RiResult riResult) throws Exception {
        long rev = riResult.getRevision();
        rev++;
        riResult.setRevision(rev);
        riResult.setRevisionDate(utilDAO.getCurrentUTCDate());
        session.saveOrUpdate(riResult);
        session.flush();
        RiResultAudit auditCheck = getRiResultAudit(session, riResult.getBusinessUnit(), riResult.getRiResultPk(), riResult.getRevision());
        if (auditCheck != null) {
            logger.error("RI Result Audit Trail revision " + riResult.getRevision() +
                        " for riResultPk " + riResult.getRiResultPk() +
                        " BU: " + riResult.getBusinessUnit() +
                        " already exists in the database. Skipping duplicate save.");
            return;
        }
        RiResultAudit audit = new RiResultAudit();
        org.apache.commons.beanutils.BeanUtils.copyProperties(audit, riResult);
        session.save(audit);
    }

    public void saveRiSrcResult(Session session, RiSrcResult riSrcResult) throws Exception {
        long rev = riSrcResult.getRevision();
        rev++;
        riSrcResult.setRevision(rev);
        riSrcResult.setRevisionDate(utilDAO.getCurrentUTCDate());
        session.saveOrUpdate(riSrcResult);
        session.flush();
        RiSrcResultAudit auditCheck = getRiSrcResultAudit(session, riSrcResult.getBusinessUnit(), riSrcResult.getRiSrcResultPk(), riSrcResult.getRevision());
        if (auditCheck != null) {
            logger.error("RI Source Result Audit Trail revision " + riSrcResult.getRevision() +
                        " for riSrcResultPk " + riSrcResult.getRiSrcResultPk() +
                        " BU: " + riSrcResult.getBusinessUnit() +
                        " already exists in the database. Skipping duplicate save.");
            return;
        }
        RiSrcResultAudit audit = new RiSrcResultAudit();
        org.apache.commons.beanutils.BeanUtils.copyProperties(audit, riSrcResult);
        session.save(audit);
    }
    
    public void saveReceiverResult(Session session, ReceiverResult receiverResult, String inspOrigin, long risn) throws Exception {
        long rev = receiverResult.getRevision();
        rev++;
        receiverResult.setRevision(rev);


        if ("S".equals(inspOrigin)) {
            RiSrcResult riSrcResult = new RiSrcResult();
            BeanUtils.copyProperties(receiverResult, riSrcResult);
            riSrcResult.setSrcsn(risn);
            session.saveOrUpdate(riSrcResult);
            session.flush();
            RiSrcResultAudit auditCheck = getRiSrcResultAudit(session, riSrcResult.getBusinessUnit(), riSrcResult.getRiSrcResultPk(), riSrcResult.getRevision());
            if (auditCheck == null) {
                RiSrcResultAudit audit = new RiSrcResultAudit();
                BeanUtils.copyProperties(riSrcResult, audit);
                audit.setRevisionDate(utilDAO.getCurrentUTCDate());
                session.save(audit);
            } else {
                logger.error("RI Source Result Audit Trail revision " + riSrcResult.getRevision() +
                           " for riSrcResultPk " + riSrcResult.getRiSrcResultPk() +
                           " BU: " + riSrcResult.getBusinessUnit() +
                           " already exists. Skipping duplicate save.");
            }
        } else {
            RiResult riResult = new RiResult();
            BeanUtils.copyProperties(receiverResult, riResult);
            riResult.setRisn(risn);
            session.saveOrUpdate(riResult);
            receiverResult.setRiResultPk(riResult.getRiResultPk());
            session.flush();
            RiResultAudit auditCheck = getRiResultAudit(session, riResult.getBusinessUnit(), riResult.getRiResultPk(), riResult.getRevision());
            if (auditCheck == null) {
                RiResultAudit audit = new RiResultAudit();
                BeanUtils.copyProperties(riResult, audit);
                audit.setRevisionDate(utilDAO.getCurrentUTCDate());
                session.save(audit);
            } else {
                logger.error("RI Result Audit Trail revision " + riResult.getRevision() +
                           " for riResultPk " + riResult.getRiResultPk() +
                           " BU: " + riResult.getBusinessUnit() +
                           " already exists. Skipping duplicate save.");
            }
        }
    }
    
    public void saveRiResultSkillOverride(Session session, GSkillLevelOverride skillOverride) throws Exception {
        session.save(skillOverride);
    }

    @Transactional
    public long saveRiNumResult(RiNumResult riNumResult) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        saveRiNumResult(session, riNumResult);
        return riNumResult.getNumResultSn();
    }

    public void saveRiNumResult(Session session, RiNumResult riNumResult) throws Exception {
        ZNextId riNumResultNext = null;
        boolean newNumResult = riNumResult.getNumResultSn() == 0;
        if(riNumResult.getNumResultSn() == 0) {
            riNumResultNext = getNext("RI_NUM_RESULT", riNumResult.getBusinessUnit(), "NUM_RESULT_SN");
            riNumResult.setNumResultSn(riNumResultNext.getNextId());
            ReceivingDAO.logger.info("NEXT ID=" + riNumResultNext.getNextId() + " PIECE=" + riNumResult.getPiece());
        }
        /** Temp code change*/
        if(riNumResult.getMeasurementType() == null) {
            riNumResult.setMeasurementType("A");
        }
        /** Temp code change */
        
        if(newNumResult) {
            session.save(riNumResult);
            //            RiNumResult saved = getRiNumResult(riNumResult.getBusinessUnit(), riNumResult.getNumResultSn());
            //            riNumResult.setRiNumResultPk(saved.getRiNumResultPk());
        } else {
            session.update(riNumResult);
        }
        session.flush();
    }

    public int deleteNumResult(Session session, long riNumResultPk, String loginId) throws Exception {
        int res = 0;
        RiNumResult riNumResult = getRiNumResult(session, riNumResultPk);
        if(riNumResult != null) {
            riNumResult.setRStatus("I");
            riNumResult.setWhoModified(loginId);
            riNumResult.setDateModified(dateUtils.getCurrentUTCDate());
            session.save(riNumResult);
            res = 1;
        }
        return res;
    }

    public void deleteRiResult(Session session, ReceiverResult receiverResult, String login, String inspOrigin) throws Exception {
        if ("S".equals(inspOrigin)) {
            RiSrcResult riSrcResult = new RiSrcResult();
            BeanUtils.copyProperties(receiverResult, riSrcResult);
            RiSrcResultAudit audit = new RiSrcResultAudit();
            PropertyHelper.copyProperties(receiverResult, audit);
            long rev = audit.getRevision();
            rev++;
            audit.setRevision(rev);
            audit.setLoginId(login);
            Date now = dateUtils.getCurrentUTCDate();
            audit.setRevisionDate(now);
            session.save(audit);
            session.delete(riSrcResult);
        } else {
            RiResult riResult = new RiResult();
            BeanUtils.copyProperties(receiverResult, riResult);
            RiResultAudit audit = new RiResultAudit();
            PropertyHelper.copyProperties(receiverResult, audit);
            long rev = audit.getRevision();
            rev++;
            audit.setRevision(rev);
            audit.setLoginId(login);
            Date now = dateUtils.getCurrentUTCDate();
            audit.setRevisionDate(now);
            session.save(audit);
            session.delete(riResult);
        }
    }

    @Transactional
    public int deleteNumResults(String businessUnit, String critCode, Long critSn, String who) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        return deleteNumResults(session, businessUnit, critCode, critSn, who);
    }

    public int deleteNumResults(Session session, String businessUnit, String critCode, Long critSn, String loginId) throws Exception {
        StringBuilder sql = new StringBuilder(512);
        sql.append("UPDATE RI_NUM_RESULT \n");
        sql.append("SET R_STATUS = 'I', WHO_MODIFIED = :login, DATE_MODIFIED = :now \n");
        sql.append("WHERE BUSINESS_UNIT = :busUnit \n");
        sql.append("  AND CRIT_CODE = :critCode ");
        if(critSn != null && critSn > 0) {
            // specific Criteria
            sql.append("  AND CRIT_SN = :critSn ");
        }
        Date now = dateUtils.getCurrentUTCDate();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("login", loginId);
        query.setParameter("now", now);
        query.setParameter("busUnit", businessUnit);
        query.setParameter("critCode", critCode);
        if(critSn != null && critSn > 0) {
            query.setParameter("critSn", critSn);
        }
        int result = query.executeUpdate();
        return result;
    }
    
    public int deleteHardNumResults(Session session, Long risn, String businessUnit) {
        StringBuilder sql = new StringBuilder(128);
        sql.append("DELETE FROM RI_NUM_RESULT \n");
        sql.append("WHERE BUSINESS_UNIT = :busUnit \n");
        sql.append("  AND RISN = :risn ");
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("risn", risn);
        query.setParameter("busUnit", businessUnit);
        
        int result = query.executeUpdate();
        return result;
    }
    
    public int deleteHardResults(Session session, Long risn, String businessUnit) {
        StringBuilder sql = new StringBuilder(128);
        sql.append("DELETE FROM RI_RESULT \n");
        sql.append("WHERE BUSINESS_UNIT = :busUnit \n");
        sql.append("  AND RISN = :risn ");
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("risn", risn);
        query.setParameter("busUnit", businessUnit);
        
        int result = query.executeUpdate();
        return result;
    }

    public int deleteHardSrcResults(Session session, Long risn, String businessUnit) {
        StringBuilder sql = new StringBuilder(128);
        sql.append("DELETE FROM RI_SRC_RESULT \n");
        sql.append("WHERE BUSINESS_UNIT = :busUnit \n");
        sql.append("  AND SRCSN = :risn "); // risn is being used instead of srcsn while fetching criteria as they contain the same value, we are doing the same here following existing usage

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("risn", risn);
        query.setParameter("busUnit", businessUnit);

        int result = query.executeUpdate();
        return result;
    }

    public int deleteHardResultAudits(Session session, Long risn, String businessUnit) {
        StringBuilder sql = new StringBuilder(128);
        sql.append("DELETE FROM RI_RESULT_AUDIT \n");
        sql.append("WHERE BUSINESS_UNIT = :busUnit \n");
        sql.append("  AND RISN = :risn ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("risn", risn);
        query.setParameter("busUnit", businessUnit);

        int result = query.executeUpdate();
        return result;
    }

    public int deleteHardSrcResultAudits(Session session, Long risn, String businessUnit) {
        StringBuilder sql = new StringBuilder(128);
        sql.append("DELETE FROM RI_SRC_RESULT_AUDIT \n");
        sql.append("WHERE BUSINESS_UNIT = :busUnit \n");
        sql.append("  AND SRCSN = :risn ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("risn", risn);
        query.setParameter("busUnit", businessUnit);

        int result = query.executeUpdate();
        return result;
    }

    public List<Long> getExistingCriteriaPkList(String businessUnit, long risn, String tableName) {
        Session session = sessionFactory.getCurrentSession();
        String pkField = tableName.equals("RI_RESULT") ? "RI_RESULT_PK" : "RI_SRC_RESULT_PK";
        String snField = tableName.equals("RI_RESULT") ? "RISN" : "SRCSN";
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT " + pkField + " FROM " + tableName + " RES \n");
        sql.append("RIGHT JOIN RI_NUM_RESULT ON RI_NUM_RESULT.RISN = RES." + snField + " \n");
        sql.append("    AND RI_NUM_RESULT.BUSINESS_UNIT = RES.BUSINESS_UNIT \n");
        sql.append("    AND RI_NUM_RESULT.CRIT_CODE = RES.CRIT_CODE AND RI_NUM_RESULT.R_STATUS = 'A' \n");
        sql.append("    AND RI_NUM_RESULT.CRIT_SN = RES.CRIT_SN \n");
        sql.append("WHERE RES.BUSINESS_UNIT = :businessUnit \n");
        sql.append("    AND RES." + snField + "= :risn \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("risn", risn);

        List<BigDecimal> pkList = query.getResultList();
        List<Long> response = pkList.stream().map(pk -> pk.longValue()).toList();
        return response;
    }
    
    //Method to check for existing audit records
    public RiResultAudit getRiResultAudit(Session session, String businessUnit, long riResultPk, long revision) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiResultAudit> criteria = builder.createQuery(RiResultAudit.class);
        Root<RiResultAudit> root = criteria.from(RiResultAudit.class);

        criteria.select(root).where(
            builder.and(
                builder.equal(root.get("businessUnit"), businessUnit),
                builder.equal(root.get("riResultPk"), riResultPk),
                builder.equal(root.get("revision"), revision)
            )
        );

        List<RiResultAudit> results = session.createQuery(criteria).getResultList();
        return results.isEmpty() ? null : results.get(0);
    }

    //Method to check for existing source result audit records
    public RiSrcResultAudit getRiSrcResultAudit(Session session, String businessUnit, long riSrcResultPk, long revision) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiSrcResultAudit> criteria = builder.createQuery(RiSrcResultAudit.class);
        Root<RiSrcResultAudit> root = criteria.from(RiSrcResultAudit.class);

        criteria.select(root).where(
            builder.and(
                builder.equal(root.get("businessUnit"), businessUnit),
                builder.equal(root.get("riSrcResultPk"), riSrcResultPk),
                builder.equal(root.get("revision"), revision)
            )
        );

        List<RiSrcResultAudit> results = session.createQuery(criteria).getResultList();
        return results.isEmpty() ? null : results.get(0);
    }
}
