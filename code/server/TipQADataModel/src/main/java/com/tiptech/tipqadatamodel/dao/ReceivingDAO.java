// LINT_TAG 57BB021DB1D1DC585E16C622F8C0056CF9B0C8B39B8E4BAFDFE91D20842B12DB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GClauseCode;
import com.tiptech.tipqadatamodel.domain.GCustomer;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.domain.RiMaintainLocByInspDTO;
import com.tiptech.tipqadatamodel.domain.RiNumCustDataCalcHist;
import com.tiptech.tipqadatamodel.domain.RiNumResult;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiPriority;
import com.tiptech.tipqadatamodel.domain.RiPriorityByInspDTO;
import com.tiptech.tipqadatamodel.domain.RiPwadmin;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiRecordAudit;
import com.tiptech.tipqadatamodel.domain.RiResult;
import com.tiptech.tipqadatamodel.domain.RiResultToolUsage;
import com.tiptech.tipqadatamodel.domain.RiSampLevel;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.domain.RiSrcResult;
import com.tiptech.tipqadatamodel.domain.RiSrcResultAudit;
import com.tiptech.tipqadatamodel.domain.RiSubTierAssoAudit;
import com.tiptech.tipqadatamodel.domain.RiSubTierAssociation;
import com.tiptech.tipqadatamodel.domain.RiTime;
import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.domain.RiTransactHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomDataDTO;
import com.tiptech.tipqadatamodel.dto.InspectionPlanDTO;
import com.tiptech.tipqadatamodel.dto.InspectionPlanRequestDTO;
import com.tiptech.tipqadatamodel.dto.PoClauseDetailDTO;
import com.tiptech.tipqadatamodel.dto.PoClauseDetailRequestDTO;
import com.tiptech.tipqadatamodel.dto.PoLineClauseCodeRelationDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.RICriteriaRecordDTO;
import com.tiptech.tipqadatamodel.dto.ReceiverQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionRecordDTO;
import com.tiptech.tipqadatamodel.dto.RiAuxIdentInfoDTO;
import com.tiptech.tipqadatamodel.dto.RiClauseDTO;
import com.tiptech.tipqadatamodel.dto.RiFaiReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiMaintainLocByInspListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiPriorityByInspListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiPriorityListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiPriorityWithNamesDTO;
import com.tiptech.tipqadatamodel.dto.RiReportToolNumberDTO;
import com.tiptech.tipqadatamodel.dto.RiSetupHistDTO;
import com.tiptech.tipqadatamodel.dto.RiSetupResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiTransactDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.dto.as9102DTO;
import com.tiptech.tipqadatamodel.enums.ReceivingInspectionRecordColumns;
import com.tiptech.tipqadatamodel.enums.RecordStatus;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.math.BigDecimal;
import java.sql.Clob;
import java.text.SimpleDateFormat;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collection;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.ListUtils.isListNullOrEmpty;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Repository(value = "ReceivingDAO")
public class ReceivingDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(ReceivingDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private GVendorDAO gVendorDAO;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private CustomerDAO customerDAO;

    @Autowired
    private PaginationUtilDAO paginationUtilDAO;

    @Autowired
    private ExportLicenseDAO exportLicenseDAO;

    @Transactional
    public List<String> getClauseCodes(List<String> businessUnits, String poNumber, long poLine, Long releaseNum) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT CLAUSE_CODE ");
        sql.append("FROM RI_PO_LINE_ITEM_CLAUSE ");
        sql.append("WHERE BUSINESS_UNIT IN (:businessUnits) ");
        sql.append(" AND PO_NUMBER = :poNumber ");
        sql.append(" AND PO_LINE = :poLine ");
        if(releaseNum != null) {
            sql.append(" AND RELEASE_NUM = :releaseNum ");
        }
        sql.append("ORDER BY CLAUSE_CODE ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnits", businessUnits);
        query.setParameter("poNumber", poNumber);
        query.setParameter("poLine", poLine);
        if(releaseNum != null) {
            query.setParameter("releaseNum", releaseNum);
        }

        List<String> qryResponse = query.list();

        return qryResponse;
    }

    @Transactional
    public boolean validateTraceableCode(String lotCode, List<String> buList, String partNumber) {

        StringBuilder sql = new StringBuilder(512);
        /**
         * The below query fits the current logic to validate for lot code
         */
        sql.append(" select count(*) ");
        sql.append(" from RI_TRANSACT ");
        sql.append(" where RI_TRANSACT.LOT_CODE = :LOT_CODE ");
        sql.append("  and RI_TRANSACT.BUSINESS_UNIT IN (:buList) ");
        sql.append("  and RI_TRANSACT.PART_NUMBER = :partNumber ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("LOT_CODE", lotCode);
        query.setParameter("buList", buList);
        query.setParameter("partNumber", partNumber);

        Object result = (Number)query.uniqueResult();
        BigDecimal count = new BigDecimal(result.toString());
        boolean isTraceableCodeValid = (count.intValue() > 0);

        if(!isTraceableCodeValid) {
            /**
             * The below query fits the older logic to validate for lot code
             */
            sql = new StringBuilder(512);
            sql.append("select count(*) ");
            sql.append("from RI_DATE_CODE ");
            sql.append("where RI_DATE_CODE.LOT_CODE = :LOT_CODE ");
            sql.append("  and RI_DATE_CODE.BUSINESS_UNIT IN (:buList) ");
            query = session.createNativeQuery(sql.toString());
            query.setParameter("LOT_CODE", lotCode);
            query.setParameter("buList", buList);

            result = (Number)query.uniqueResult();
            count = new BigDecimal(result.toString());
            isTraceableCodeValid = (count.intValue() > 0);
        }
        return isTraceableCodeValid;
    }

    @Transactional
    public boolean validateHeatCode(String heatCode, List<String> buList, String partNumber) {

        StringBuilder sql = new StringBuilder(512);
        /**
         * The below query fits the current logic to validate for heat code
         */
        sql.append(" select count(*) ");
        sql.append(" from RI_TRANSACT ");
        sql.append(" where RI_TRANSACT.HEAT_CODE = :HEAT_CODE ");
        sql.append("  and RI_TRANSACT.BUSINESS_UNIT IN (:buList) ");
        sql.append("  and RI_TRANSACT.PART_NUMBER = :partNumber ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("HEAT_CODE", heatCode);
        query.setParameter("buList", buList);
        query.setParameter("partNumber", partNumber);

        Object result = (Number)query.uniqueResult();
        BigDecimal count = new BigDecimal(result.toString());
        boolean isHeatCodeValid = (count.intValue() > 0);

        return isHeatCodeValid;
    }

    @Transactional
    public boolean validateDateCode(String dateCode, List<String> buList, String partNumber) {

        StringBuilder sql = new StringBuilder(512);
        /**
         * The below query fits the current logic to validate for heat code
         */
        sql.append(" select count(*) ");
        sql.append(" from RI_TRANSACT ");
        sql.append(" where RI_TRANSACT.DATE_CODE = :DATE_CODE ");
        sql.append("  and RI_TRANSACT.BUSINESS_UNIT IN (:buList) ");
        sql.append("  and RI_TRANSACT.PART_NUMBER = :partNumber ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("DATE_CODE", dateCode);
        query.setParameter("buList", buList);
        query.setParameter("partNumber", partNumber);

        Object result = (Number)query.uniqueResult();
        BigDecimal count = new BigDecimal(result.toString());
        boolean isDateCodeValid = (count.intValue() > 0);

        return isDateCodeValid;
    }

    @Transactional
    public boolean validateTraceCode(String traceCode, List<String> buList, String partNumber) {

        StringBuilder sql = new StringBuilder(512);
        /**
         * The below query fits the current logic to validate for heat code
         */
        sql.append(" select count(*) ");
        sql.append(" from RI_TRANSACT ");
        sql.append(" where RI_TRANSACT.TRACE_CODE = :TRACE_CODE ");
        sql.append("  and RI_TRANSACT.BUSINESS_UNIT IN (:buList) ");
        sql.append("  and RI_TRANSACT.PART_NUMBER = :partNumber ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("TRACE_CODE", traceCode);
        query.setParameter("buList", buList);
        query.setParameter("partNumber", partNumber);

        Object result = (Number)query.uniqueResult();
        BigDecimal count = new BigDecimal(result.toString());
        boolean isTraceCodeValid = (count.intValue() > 0);

        return isTraceCodeValid;
    }

    /**
     * This method retrieves the RISN and Part Revision from the RI_RECORD table
     * and returns a collection of RiRecord objects.The Join is between
     * RI_RECORD and RI_SERIAL tables using the given Part, Serial and BU data.
     *
     * @param aPartNumber
     * @param aSerialNumber
     * @param aBusinessUnit
     * @return Collection of RiRecords
     */
    public Collection<RiRecord> getPartRevAndRISNFromRiRecord(String aPartNumber, String aSerialNumber, String aBusinessUnit) {
        return getPartRevAndRISNFromRiRecord(aPartNumber, aSerialNumber, List.of(aBusinessUnit));
    }

    @Transactional
    public Collection<RiRecord> getPartRevAndRISNFromRiRecord(String aPartNumber, String aSerialNumber, List<String> buList) {

        StringBuilder sql = new StringBuilder(512);
        sql.append(" SELECT RI_RECORD.RISN, RI_RECORD.PART_REVISION ");
        sql.append(" FROM RI_RECORD, RI_SERIAL ");
        sql.append(" WHERE RI_RECORD.RECEIVER_NUM = RI_SERIAL.RECEIVER_NUM ");
        sql.append("  AND RI_SERIAL.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT ");
        sql.append("  AND RI_RECORD.BUSINESS_UNIT IN (:buList) ");
        sql.append("  AND RI_SERIAL.RI_SERIAL_SN = :SERIAL_NUMBER ");
        sql.append("  AND RI_SERIAL.PART_NUMBER = :PART_NUMBER ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("SERIAL_NUMBER", aSerialNumber);
        query.setParameter("PART_NUMBER", aPartNumber);
        query.setParameter("buList", buList);

        Collection<RiRecord> riRecords = new ArrayList<>();
        List<Object[]> queryResult = query.list();
        if(queryResult != null) {
            int queryResultSize = queryResult.size();
            RiRecord riRecord;
            for(int i = 0; i < queryResultSize; i++) {
                Object[] queryObject = queryResult.get(i);
                Number risn = (Number)queryObject[0];
                riRecord = new RiRecord();
                riRecord.setRisn(((risn != null) ? Long.parseLong(risn.toString()) : 0L));
                riRecord.setPartRevision((String)(queryObject[1]));

                riRecords.add(riRecord);
            }
        }
        return riRecords;
    }

    /**
     * This method fetches the list of Recently Completed Receiver number
     * Operations.
     *
     * @return
     */
    @Transactional
    public ReceiverQueryResponseDTO getMostRecentlyCompletedReceiptInformation(String partNumber, String serialNumber, String businessUnit) {

        String sql
                = "SELECT R.RECEIVER_NUM, "
                + "  R.PART_NUMBER, "
                + "  R.DATE_COMPLETED, "
                + "  (SELECT BEGINNING_SN "
                + "  FROM RI_TRANSACT T "
                + "  WHERE T.RECEIVER_NUM = R.RECEIVER_NUM "
                + "  AND T.BUSINESS_UNIT  = R.BUSINESS_UNIT "
                + "  AND T.BEGINNING_SN   = :SERIAL_NUMBER "
                + "  ) AS BEGINNING_SN, "
                + "  (SELECT HEAT_CODE "
                + "  FROM RI_TRANSACT T "
                + "  WHERE T.RECEIVER_NUM = R.RECEIVER_NUM "
                + "  AND T.BUSINESS_UNIT  = R.BUSINESS_UNIT "
                + "  AND T.BEGINNING_SN   = :SERIAL_NUMBER "
                + "  ) AS HEAT_CODE "
                + "FROM RI_RECORD R "
                + "WHERE BUSINESS_UNIT = :BUSINESS_UNIT "
                + "AND RECEIVER_NUM = "
                + "  (SELECT RECEIVER_NUM "
                + "  FROM RI_RECORD "
                + "  WHERE PART_NUMBER  = :PART_NUMBER "
                + "  AND BUSINESS_UNIT  = :BUSINESS_UNIT "
                + "  AND DATE_COMPLETED = "
                + "    (SELECT MAX(RZ.DATE_COMPLETED) "
                + "    FROM RI_RECORD RZ "
                + "    JOIN RI_TRANSACT TZ "
                + "    ON RZ.RECEIVER_NUM     = TZ.RECEIVER_NUM "
                + "    AND RZ.BUSINESS_UNIT   = TZ.BUSINESS_UNIT "
                + "    AND RZ.PART_NUMBER     = :PART_NUMBER "
                + "    AND RZ.BUSINESS_UNIT   = :BUSINESS_UNIT "
                + "    AND RZ.DATE_COMPLETED IS NOT NULL "
                + "    AND TZ.BEGINNING_SN    = :SERIAL_NUMBER "
                + "    AND TZ.PART_NUMBER     = :PART_NUMBER "
                + "    ) "
                + "  )";

//This query returns one for each pn/sn combination.
//RI_TRANSACT_SN, BU  -- RI TRANSACT
// RISN and BU or RECEIVER NUM and BU in RI_RECORD
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("SERIAL_NUMBER", serialNumber);
        query.setParameter("PART_NUMBER", partNumber);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        Object[] queryResult = (Object[])query.uniqueResult();

        ReceiverQueryResponseDTO receiverQueryResponseDTO = null;
        if(queryResult != null && queryResult.length == 5) {
            receiverQueryResponseDTO = new ReceiverQueryResponseDTO();
            receiverQueryResponseDTO.setReceiverNumber((String)queryResult[0]);
            receiverQueryResponseDTO.setPartNumber((String)queryResult[1]);
            receiverQueryResponseDTO.setDateCompleted((Date)queryResult[2]);
            receiverQueryResponseDTO.setSerialNumber((String)queryResult[3]);
            receiverQueryResponseDTO.setHeatCode(queryResult[4] == null ? null : (String)queryResult[4]);
        }

        return receiverQueryResponseDTO;
    }


    public List<RiRecord> getSiRecordsByPOWithRemainingQty(Session session, String businessUnit, String poNumber, Long releaseNum, Long lineNumber) {
        if(isNullorEmpty(poNumber) && isNull(releaseNum) && isNull(lineNumber)) {
            return new ArrayList<>();
        }

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiRecord> criteria = builder.createQuery(RiRecord.class);
        Root<RiRecord> root = criteria.from(RiRecord.class);

        final List<Predicate> predicates = new ArrayList<>(8);
        predicates.add(builder.equal(root.get("inspOrigin"), "S"));
        predicates.add(builder.equal(root.get("inspStatus"), "C"));
        predicates.add(builder.greaterThan(root.get("srcRmainQtyAcpt"), 0));
        predicates.add(builder.or(
                builder.notEqual(root.get("srcFullyReceived"), "T"),
                builder.isNull(root.get("srcFullyReceived"))));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        if(!isNullorEmpty(poNumber)) {
            predicates.add(builder.equal(root.get("poNumber"), poNumber));
        }
        if(!isNull(releaseNum)) {
            predicates.add(builder.equal(root.get("releaseNum"), releaseNum));
        }
        if(!isNull(lineNumber)) {
            predicates.add(builder.equal(root.get("lineNumber"), lineNumber));
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).getResultList();
    }

    @Transactional
    public List<RiRecord> getReceivingInspections(String supplier, String businessUnit, Boolean activateSupplierBySiteCode, String siteCode, RecordStatus recordStatus) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<GroupQueryCondition> groupQueryConditionList = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "supplier", supplier));
        conditions.add(new QueryCondition(ConditionType.EQ, "inspOrigin", "S"));

        switch(recordStatus) {
            case Open:
                String inspStatuses[] = {"W", "S"};
                conditions.add(new QueryCondition(ConditionType.IN, "inspStatus", inspStatuses));
                break;
            case ClosedInLast365:
                LocalDate date = LocalDate.now();
                date = date.minusDays(365);
                Date saveDate = new Date(date.toEpochDay());
                conditions.add(new QueryCondition(ConditionType.EQ, "inspStatus", "C"));
                conditions.add(new QueryCondition(ConditionType.GE, "dateCompleted", saveDate));
                break;
            default:
                // Do nothing
                break;
        }

        if(activateSupplierBySiteCode) {
            if(siteCode == null) {
                groupQueryConditionList.add(new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>()));
                groupQueryConditionList.get(0).addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "siteCode", null));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCode));
            }
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        }

        List<RiRecord> riRecords = queryList(RiRecord.class, conditions, session, null, groupQueryConditionList);
        return riRecords;
    }


    @Transactional
    public void saveRiRecord(RiRecord riRecord) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        saveRiRecord(session, riRecord);
    }

    public void saveRiRecord(Session session, RiRecord riRecord) throws Exception {
        if(isNull(session)) {
            session = sessionFactory.getCurrentSession();
        }

        ZNextId zNextIdRiRecord = null;

        if(riRecord.getRisn() == 0) {
            zNextIdRiRecord = getNext("RI_RECORD", riRecord.getBusinessUnit(), "RISN");
            riRecord.setRisn(zNextIdRiRecord.getNextId());
            riRecord.setRevision(1L);
            if("S".equals(riRecord.getInspOrigin())) {
                riRecord.setReceiverNum("SRC" + riRecord.getRisn());
            }
        } else {
            riRecord.setRevision(riRecord.getRevision() + 1);
        }

        riRecord.setDateModified(utilDAO.getCurrentUTCDate());

        if (!isNullorEmpty(riRecord.getSupplier()) && riRecord.getDateRec() != null) {
            GVendor supplier = gVendorDAO.getActiveGVendor(session, riRecord.getSupplier(), riRecord.getBusinessUnit());
            if (supplier != null) {
                if (supplier.getVLastRec() == null) {
                    supplier.setVLastRec(riRecord.getDateRec());
                } else if (supplier.getVLastRec().compareTo(riRecord.getDateRec()) < 0) {
                        supplier.setVLastRec(riRecord.getDateRec());
                }
            }
        }

        session.saveOrUpdate(riRecord);

        RiRecordAudit riRecordAudit = new RiRecordAudit();
        BeanUtils.copyProperties(riRecordAudit, riRecord);
        RiRecordAudit auditCheck = getRiRecordAudit(session, riRecord.getBusinessUnit(), riRecord.getRisn(), riRecord.getRevision());
        boolean saveAuditTrail = auditCheck == null;
        if(!saveAuditTrail) {
            logger.error("RI Audit Trail revision " + riRecord.getRevision() + " for risn " + riRecord.getRisn() + " BU: " + riRecord.getBusinessUnit() + " already exists in the database.");
        } else {
            session.save(riRecordAudit);
        }

    }

    public void updateSaveRiTransact(RiTransact riTransact, boolean isNew) throws Exception {
        Transaction tx = null;
        if(riTransact.getRiTransactSn() == 0 && isNew) {
            ZNextId zNextIdTransact = null;
            zNextIdTransact = getNext("RI_TRANSACT", riTransact.getBusinessUnit(), "RI_TRANSACT_SN");
            riTransact.setRiTransactSn(zNextIdTransact.getNextId());
            riTransact.setRevision(1);
        } else {
            riTransact.setRevision(riTransact.getRevision() + 1);
        }
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(isNew) {
                session.save(riTransact);
            } else {
                session.update(riTransact);
            }
            RiTransactHist riTransactHist = new RiTransactHist();
            copyProperties(riTransact, riTransactHist);
            session.save(riTransactHist);
            tx.commit();
            session.close();
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }

    @Transactional
    public void saveRiSrcResult(RiSrcResult riResult) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        saveRiSrcResult(session, riResult);
    }

    public void saveRiSrcResult(Session session, RiSrcResult riResult) throws Exception {
        session.saveOrUpdate(riResult);
        RiSrcResultAudit riResultAudit = new RiSrcResultAudit();
        BeanUtils.copyProperties(riResultAudit, riResult);
        session.save(riResultAudit);
    }

    @Transactional
    public RiSrcResult getRiSrcResult(String businessUnit, long risn, String critCode, long critSn, String critType) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "srcsn", risn));
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "critSn", critSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "critType", critType));

        RiSrcResult riResult = querySingle(session, RiSrcResult.class, conditions);
        return riResult;
    }



    @Transactional
    public RiRecord getRiRecord(String businessUnit, long risn, String receiverNum) {
        Session session = sessionFactory.getCurrentSession();
        return getRiRecord(session, businessUnit, risn, receiverNum);
    }

    public RiRecord getRiRecord(Session session, String businessUnit, long risn, String receiverNum) {
        List<QueryCondition> conditions = new ArrayList<>();

        if(!isNull(risn) && risn > 0) {
            conditions.add(new QueryCondition(ConditionType.EQ, "risn", risn));
        } else {
            conditions.add(new QueryCondition(ConditionType.EQ, "receiverNum", receiverNum));
        }

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        RiRecord riRecord = querySingle(session, RiRecord.class, conditions);

        if(!isNull(riRecord) && !isNullorEmpty(riRecord.getCustomerNumber())) {
            List<String> buList = businessUnitDAO.getBusinessUnitList(businessUnit);
            GCustomer gCustomer = customerDAO.getCustomerRecord(riRecord.getCustomerNumber(), buList);
            riRecord.setCustomerName(gCustomer.getCustomerName());
        }

        return riRecord;
    }

    @Transactional
    public List<RiRecord> getMatchingSourceInspection(String businessUnit, String poNumber, String partNumber, String supplier, String siteCode, BigDecimal riLotQty, boolean activateSupplierBySite) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", poNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "supplier", supplier));
        if (activateSupplierBySite) {
            if (siteCode == null) {
                conditions.add(new QueryCondition(ConditionType.NULL, "siteCode", null));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCode));
            }
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "inspOrigin", "S"));
        conditions.add(new QueryCondition(ConditionType.EQ, "inspStatus", "C"));
        conditions.add(new QueryCondition(ConditionType.EQ, "srcFullyReceived", "F"));
        conditions.add(new QueryCondition(ConditionType.GE, "srcRmainQtyAcpt", riLotQty));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "dateCompleted"));

        List<RiRecord> siList = queryList(RiRecord.class, conditions, orders, session);
        return siList;
    }

    @Transactional
    public List<RiRecord> getMatchingReceivingInspection(String businessUnit, String poNumber, String partNumber, String supplier, String siteCode, BigDecimal riLotQty) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", poNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "supplier", supplier));
        conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "inspOrigin", "R"));
        conditions.add(new QueryCondition(ConditionType.EQ, "inspStatus", "W"));
        conditions.add(new QueryCondition(ConditionType.LE, "lotQty", riLotQty));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        List<RiRecord> siList = queryList(RiRecord.class, conditions, session);
        return siList;
    }

    public RiRecord getRiRecord(String businessUnit, Long releaseNum, String poNumber, Long lineNumber) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "releaseNum", releaseNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", poNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "lineNumber", lineNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        RiRecord riRecord = querySingle(session, RiRecord.class, conditions);
        return riRecord;
    }

    @Transactional
    public String[] getRiRecordCertInfo(List<String> buList, String supplier, String siteCode, String partNum, String mfgPart, String hostOrg) {
        Session session = sessionFactory.getCurrentSession();
        return getRiRecordCertInfo(session, buList, supplier, siteCode, partNum, mfgPart, hostOrg);
    }

    public String[] getRiRecordCertInfo(Session session, List<String> buList, String supplier, String siteCode, String partNum, String mfgPart, String hostOrg) {
        StringBuilder sql = new StringBuilder();
        String vendCert = "F";
        String partCert = "F";

        sql.append("SELECT G_VENDOR_SURVEY.CERTIFICATION_FLAG ");
        sql.append("FROM G_VENDOR_SURVEY ");
        sql.append("WHERE G_VENDOR_SURVEY.SUPPLIER = :supplier ");
        if(siteCode != null) {
            sql.append("AND (G_VENDOR_SURVEY.SITE_CODE = :siteCode OR G_VENDOR_SURVEY.SITE_CODE = 'N/A') ");
        }
        sql.append("AND G_VENDOR_SURVEY.BUSINESS_UNIT IN ( :buList ) ");

        logger.debug(sql.toString() + "\n'" + supplier + "'\n'" + siteCode + "'\n'" + buList + "'");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("supplier", supplier);
        query.setParameterList("buList", buList);
        if(siteCode != null) {
            query.setParameter("siteCode", siteCode);
        }

        List<String> queryResponse = query.list();
        logger.debug("getRiRecordCertInfo survey count: " + queryResponse.size());

        for(String item : queryResponse) {
            vendCert = "T".equals(item) ? "T" : vendCert;
        }

        sql.delete(0, sql.length());
        sql.append("SELECT SR_PN_CERT.CERTIFICATION_FLAG ");
        sql.append("FROM SR_PN_CERT ");
        sql.append("WHERE SR_PN_CERT.BUSINESS_UNIT IN ( :buList ) ");
        if(partNum != null) {
            sql.append("AND (SR_PN_CERT.PART_NUMBER = :partNum OR SR_PN_CERT.PART_NUMBER = 'N/A') ");
        }
        if(supplier != null) {
            sql.append("AND (SR_PN_CERT.SUPPLIER_NUMBER = :supplier OR SR_PN_CERT.SUPPLIER_NUMBER = 'N/A') ");
        }
        if(siteCode != null) {
            sql.append("AND (SR_PN_CERT.SITE_CODE = :siteCode OR SR_PN_CERT.SITE_CODE = 'N/A') ");
        }
        if(mfgPart != null) {
            sql.append("AND (SR_PN_CERT.MFG_PART_NUMBER = :mfgPart OR SR_PN_CERT.MFG_PART_NUMBER IS NULL OR SR_PN_CERT.MFG_PART_NUMBER = '') ");
        }
        if(hostOrg != null) {
            sql.append("AND (SR_PN_CERT.HOST_ORGANIZATION = :hostOrg OR SR_PN_CERT.HOST_ORGANIZATION IS NULL OR SR_PN_CERT.HOST_ORGANIZATION = '') ");
        }

        logger.debug(sql.toString());
        query = session.createNativeQuery(sql.toString());

        query.setParameterList("buList", buList);
        if(partNum != null) {
            query.setParameter("partNum", partNum);
        }
        if(supplier != null) {
            query.setParameter("supplier", supplier);
        }
        if(siteCode != null) {
            query.setParameter("siteCode", siteCode);
        }
        if(mfgPart != null) {
            query.setParameter("mfgPart", mfgPart);
        }
        if(hostOrg != null) {
            query.setParameter("hostOrg", hostOrg);
        }

        queryResponse = query.list();
        logger.debug("getRiRecordCertInfo pn_cert count: " + queryResponse.size());

        for(String item : queryResponse) {
            partCert = "T".equals(item) ? "T" : partCert;
        }

        String result[] = {vendCert, partCert};

        return result;

    }

    @Transactional
    public RiAuxIdentInfoDTO getRiRecordAuxInfo(List<String> buList, long risn) {
        RiAuxIdentInfoDTO response = new RiAuxIdentInfoDTO();

        StringBuilder sql = new StringBuilder(1200);

        sql.append("SELECT DISTINCT RI_RECORD.RISN, \n");
        sql.append("    RI_RECORD.BUSINESS_UNIT, \n");
        sql.append("    G_ITEM_MASTER.PART_IS_ON_HOLD, \n");
        sql.append("    G_ITEM_MASTER.PART_DESC, \n");
        sql.append("    G_PART_CRITICALITY.PART_CRITICALITY_DESC, \n");
        sql.append("    G_VENDOR.V_NAME, \n");
        sql.append("    RI_PO_LINE_ITEM.CONTRACT_HEADER, \n");
        sql.append("    RI_PO_LINE_ITEM.CONTRACT_LINE_ITEM, \n");
        sql.append("    RI_PO_LINE_ITEM.PRIORITY_RATING, \n");
        sql.append("    G_ITEM_MASTER.TRACE_BY_SERIAL_NUMBER, \n");
        sql.append("    G_ITEM_MASTER.MODEL_NUMBER, \n");
        sql.append("    G_PROJECT.PROJECT_DESC, \n");
        sql.append("    G_ITEM_MASTER_EXT.TRACE_BY_INVENTORY_ITEM_NUMBER \n");
        sql.append("FROM RI_RECORD \n");
        sql.append("LEFT JOIN G_ITEM_MASTER ON G_ITEM_MASTER.PART_NUMBER = RI_RECORD.PART_NUMBER AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :buList ) \n");
        sql.append("LEFT JOIN G_PART_CRITICALITY ON G_PART_CRITICALITY.PART_CRITICALITY_CODE = RI_RECORD.PART_CRITICALITY_CODE AND G_PART_CRITICALITY.BUSINESS_UNIT IN ( :buList ) \n");
        sql.append("LEFT JOIN G_VENDOR ON G_VENDOR.V_NUMBER = RI_RECORD.SUPPLIER AND G_VENDOR.BUSINESS_UNIT in ( :buList ) \n");
        sql.append("LEFT JOIN RI_PO_LINE_ITEM ON RI_PO_LINE_ITEM.PO_NUMBER = RI_RECORD.PO_NUMBER \n");
        sql.append("    AND RI_PO_LINE_ITEM.PO_LINE = RI_RECORD.LINE_NUMBER \n");
        sql.append("    AND RI_PO_LINE_ITEM.RELEASE_NUM = RI_RECORD.RELEASE_NUM \n");
        sql.append("    AND RI_PO_LINE_ITEM.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN G_PROJECT ON G_PROJECT.PROJECT = RI_RECORD.WDS_PROJECT AND G_PROJECT.BUSINESS_UNIT IN ( :buList ) \n");
        sql.append("LEFT JOIN G_ITEM_MASTER_EXT ON G_ITEM_MASTER_EXT.PART_NUMBER = RI_RECORD.PART_NUMBER AND G_ITEM_MASTER_EXT.BUSINESS_UNIT IN ( :buList ) \n");
        sql.append("WHERE RI_RECORD.RISN = :risn \n");
        sql.append("  AND RI_RECORD.BUSINESS_UNIT = :busUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("risn", risn);
        query.setParameter("busUnit", buList.get(0));
        query.setParameterList("buList", buList);

        logger.debug("getRiRecordAuxInfo query: \n" + sql.toString());

        List<Object[]> queryResponse = query.list();
        logger.debug("getRiRecordAuxInfo result count: " + queryResponse.size());

        if(queryResponse != null && !queryResponse.isEmpty()) {
            Object item[] = queryResponse.get(0);

            response.setPartIsOnHold((String)item[2]);
            response.setPartDesc((String)item[3]);
            response.setPartCriticalityDesc((String)item[4]);
            response.setVname((String)item[5]);
            response.setContractHeader((String)item[6]);
            if(item[7] != null) {
                response.setContractLineItem(((BigDecimal)item[7]).longValue());
            }
            response.setPriorityRating((String)item[8]);
            response.setTraceBySerialNumber((String)item[9]);
            response.setModelNumber((String)item[10]);
            response.setProjectDesc((String)item[11]);
            response.setTraceByInventoryItemNumber((String) item[12]);
        }

        return response;

    }

    @Transactional
    public RiRecordAudit getRiRecordAudit(String businessUnit, long risn, long revision) {
        Session session = sessionFactory.getCurrentSession();
        return getRiRecordAudit(session, businessUnit, risn, revision);
    }

    public RiRecordAudit getRiRecordAudit(Session session, String businessUnit, long risn, long revision) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "risn", risn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "revision", revision));

        RiRecordAudit riRecordAudit = querySingle(session, RiRecordAudit.class, conditions);
        return riRecordAudit;
    }

    public List<RiRecordAudit> getRiRecordAuditList(Session session, String businessUnit, long risn) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiRecordAudit> criteria = builder.createQuery(RiRecordAudit.class);
        Root<RiRecordAudit> root = criteria.from(RiRecordAudit.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"),businessUnit));

        predicates.add(builder.equal(root.get("risn"), risn));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.orderBy(builder.desc(root.get("revision")));

        List<RiRecordAudit> response = session.createQuery(criteria).getResultList();

        return response;
    }

    public List<RiTransactHist> getRiTransactHistList(Session session, String businessUnit, String receiverNum) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiTransactHist> criteria = builder.createQuery(RiTransactHist.class);
        Root<RiTransactHist> root = criteria.from(RiTransactHist.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"),businessUnit));

        predicates.add(builder.equal(root.get("receiverNum"), receiverNum));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.orderBy(builder.desc(root.get("revision")));

        List<RiTransactHist> response = session.createQuery(criteria).getResultList();

        return response;
    }

    @Transactional
    public List<PoClauseDetailDTO> getPoClauseDetailList(List<String> businessUnitList, PoClauseDetailRequestDTO req) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select C.BUSINESS_UNIT, R.CLAUSE_CODE, C.CLAUSE_DESC, ");
        sql.append("R.CLAUSE_MTSN, R.ATTACHMENT_GRP, R.RISN ");
        sql.append("from RI_RECEIVER_CLAUSE R, G_CLAUSE_CODE C ");
        sql.append("where R.RISN = :risn and R.CLAUSE_CODE = C.CLAUSE_CODE  ");
        sql.append("and R.BUSINESS_UNIT = :businessUnit and C.BUSINESS_UNIT in (:businessUnitList) ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("risn", req.getRisn());
        query.setParameter("businessUnit", req.getBusinessUnit());
        query.setParameter("businessUnitList", businessUnitList);

        List<Object[]> qryResponse = query.list();

        List<PoClauseDetailDTO> resultList = qryResponse
                .stream()
                .map(poClauseDetail -> new PoClauseDetailDTO(poClauseDetail))
                .collect(Collectors.toList());

        return resultList;
    }

    @Transactional
    public GClauseCode getClauseCode(List<String> businessUnitList, String clauseCode) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "clauseCode", clauseCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        GClauseCode resp = querySingle(session, GClauseCode.class, conditions);
        return resp;

    }

    @Transactional
    public RiPoLineItem getPoRecord(String businessUnit, String poNumber, Long releaseNum, Long poLine) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", poNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "releaseNum", releaseNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "poLine", poLine));

        RiPoLineItem poLineItem = querySingle(session, RiPoLineItem.class, conditions);
        return poLineItem;
    }

    @Transactional
    public void updatePoDetailViewed(String businessUnit, Long risn) {
        StringBuilder sb = new StringBuilder(200);
        sb.append("update RI_RECORD SET PURCH_DETAIL_VIEWED = 'T' ");
        sb.append("where (BUSINESS_UNIT = :BUSINESS_UNIT) and (RISN = :risn)");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("risn", risn);
        query.executeUpdate();
    }


    public List<RiResult> getFaiIncompleteResultList(Session session, String businessUnit, long risn) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<GroupQueryCondition> groupQueryConditionList = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "risn", risn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        groupQueryConditionList.add(new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>()));
        groupQueryConditionList.get(0).addConditionToTheGroup(new QueryCondition(ConditionType.NULL, "faiComplete", null));
        groupQueryConditionList.get(0).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "faiComplete", "F"));

        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "critCodeOrder"));

        return queryList(RiResult.class, conditions, session, orders, groupQueryConditionList);
    }

    @Transactional
    public List<RICriteriaRecordDTO> getRiCriteriaRecords(List<String> buList, Long risn, String inspOrigin) {
        Session session = sessionFactory.getCurrentSession();
        return getRiCriteriaRecords(session, buList, risn, inspOrigin);
    }

    public List<RICriteriaRecordDTO> getRiCriteriaRecords(Session session, List<String> buList, Long risn, String inspOrigin) {
        String resultTable;
        String snField;
        String pkField;
        if ("S".equals(inspOrigin)) {
            resultTable = "RI_SRC_RESULT";
            snField = "SRCSN";
            pkField = "RI_SRC_RESULT_PK";
        } else {
            resultTable = "RI_RESULT";
            snField = "RISN";
            pkField = "RI_RESULT_PK";
        }
        StringBuilder sql = new StringBuilder(2560);
        List<RICriteriaRecordDTO> response = new ArrayList<>();
        String riCommCritTable = "RI_COMM_CRIT_HIST";

        sql.append(String.format("SELECT DISTINCT RES.%s, \n", pkField));          // 0
        sql.append("  RES.AQL,  \n");
        sql.append("  RES.BUSINESS_UNIT,  \n");
        sql.append("  RES.CHILD_NCSN, \n");
        sql.append("  RES.CRIT_CODE,  \n");
        sql.append("  RES.CRIT_CODE_ORDER, \n");             // 5
        sql.append("  RES.CRIT_GROUP_ORDER,  \n");
        sql.append("  RES.CRIT_REV,  \n");
        sql.append("  RES.CRIT_TYPE,  \n");
        sql.append("  RES.CURRENT_LEVEL,  \n");
        sql.append("  RES.DEFECT_CODE,  \n");                // 10
        sql.append("  RES.DEFECT_LOCATION,  \n");
        sql.append("  RES.FAIL_QTY,  \n");
        sql.append("  RES.FAI_COMPLETE,  \n");
        sql.append("  RES.INSPECTION_LEVEL,  \n");
        sql.append("  RES.LOGIN_ID,  \n");                   // 15
        sql.append("  RES.ORIGINATING_BUSINESS_UNIT,  \n");
        sql.append("  RES.PASS_QTY,  \n");
        sql.append("  RES.PLAN_CODE,  \n");
        sql.append("  RES.REJECT_QTY,  \n");
        sql.append("  RES.SAMPLE_SIZE,  \n");                // 20
        sql.append("  RES.SKILL_LEVEL,  \n");
        sql.append("  RI_CRITERIA.ATTACHMENT_GRP,  \n");
        sql.append("  RI_CRITERIA.ATTACHMENT_GRP_TEMPLATE,  \n");
        sql.append("  RI_CRITERIA.ATTACHMENT_GRP_VIEWABLE,  \n");
        sql.append("  RI_CRITERIA.COMPONENT_PART_NUMBER,  \n");    // 25
        sql.append("  G_ITEM_MASTER.PART_DESC AS COMPONENT_PART_DESC,  \n");
        sql.append("  RES.OPERATION_STATUS,  \n");
        sql.append("  RI_CRITERIA.INST_MTSN,  \n");
        sql.append("  RI_CRITERIA.MEASUREMENT_REQ,  \n");
        sql.append("  RES.REVISION_DATE,  \n");                // 30
        sql.append("  " + riCommCritTable + ".ATTACHMENT_GRP AS ATTACHMENT_GRP2,  \n");
        sql.append("  " + riCommCritTable + ".ATTACHMENT_GRP_TEMPLATE AS ATTACHMENT_GRP_TEMPLATE2,  \n");
        sql.append("  " + riCommCritTable + ".ATTACHMENT_GRP_VIEWABLE AS ATTACHMENT_GRP_VIEWABLE2,  \n");
        sql.append("  " + riCommCritTable + ".CRIT_STATUS AS CRIT_STATUS2,  \n");
        sql.append("  " + riCommCritTable + ".INST_MTSN AS INST_MTSN2,  \n");  // 35
        sql.append("  " + riCommCritTable + ".MEASUREMENT_REQ AS MEASUREMENT_REQ2,  \n");
        sql.append("  " + riCommCritTable + ".CRIT_DATE AS CRIT_DATE2, \n");
        sql.append("  RI_NUM_RESULT.SERIAL_NUM, \n");
        sql.append("  RI_NUM_RESULT.PIECE, \n");
        sql.append("  RI_NUM_RESULT.MEASURE, \n");                 // 40
        sql.append("  RI_CRITERIA.SPEC_MIN, \n");
        sql.append("  " + riCommCritTable + ".SPEC_MIN AS SPEC_MIN2, \n");
        sql.append("  RI_CRITERIA.TARGET, \n");
        sql.append("  " + riCommCritTable + ".TARGET AS TARGET2, \n");
        sql.append("  RI_CRITERIA.SPEC_MAX, \n");                  // 45
        sql.append("  " + riCommCritTable + ".SPEC_MAX AS SPEC_MAX2, \n");
        sql.append("  RI_CRITERIA.UNITS2 AS UOM, \n");
        sql.append("  " + riCommCritTable + ".UNITS2 AS UOM2, \n");
        sql.append("  RI_CRITERIA.MIN_DECIMAL_PRECISION AS DECPREC, \n");
        sql.append("  " + riCommCritTable + ".MIN_DECIMAL_PRECISION AS DECPREC2, \n"); // 50
        sql.append("  RI_NUM_RESULT.MEASUREMENT_TYPE, \n");
        sql.append("  RI_NUM_RESULT.ATTRIBUTE, \n");
        sql.append("  RI_NUM_RESULT.ACTION_CODE, \n");
        sql.append("  RI_NUM_RESULT.FINDING_CODE, \n");
        sql.append("  RI_NUM_RESULT.RI_NUM_RESULT_PK, \n");        // 55
        sql.append("  RES.RESULT_MTSN, \n");
        sql.append("  RES.CRIT_SN,  \n");
        sql.append("  NONCONFORM.NC_STATUS, \n");
        sql.append("  RI_CRITERIA.CRIT_DESC, \n");
        sql.append("  " + riCommCritTable + ".CRIT_DESC AS CRIT_DESC2, \n");  // 60
        sql.append("  RI_NUM_RESULT.CRIT_TYPE AS NUM_CRIT_TYPE, \n");
        sql.append("  RES.BLANK_INST_MTSN, \n");
        sql.append("  RES.BLANK_CRIT_DESC,  \n");
        sql.append("  RI_CRITERIA.PRELOAD_QTY_TYPE, \n");
        sql.append("  " + riCommCritTable + ".PRELOAD_QTY_TYPE AS PRELOAD_QTY_TYPE2, \n");  // 65
        sql.append("  RI_CRITERIA.NUMBER_ROWS_PER_PIECE, \n");
        sql.append("  " + riCommCritTable + ".NUMBER_ROWS_PER_PIECE AS NUMBER_ROWS_PER_PIECE2, \n");
        sql.append("  RES.INST_ATTACHMENT_GRP, \n"); // 68
        sql.append("  RES.FAI_RESULT_TRACE, \n");
        sql.append("  RI_CRITERIA.TOLERANCE_TYPE, \n");   // 70
        sql.append("  " + riCommCritTable + ".TOLERANCE_TYPE AS TOLERANCE_TYPE2, \n");
        sql.append("  RES.RESULT_ATTACHMENT_GRP, \n");
        sql.append("  RI_CRITERIA.SPC_CRIT_SN, \n");
        sql.append("  " + riCommCritTable + ".SPC_CRIT_SN AS SPC_CRIT_SN2, ");
        sql.append("  RI_NUM_RESULT.NUM_RESULT_SN, \n");   // 75
        sql.append("  RI_CRITERIA.MACHINE_CAPABLE, \n");
        sql.append("  RI_CRITERIA.MACHINE_DATA_RETRIEVAL_METHOD, \n");
        sql.append("  RI_CRITERIA.MACHINE_DATA_DEVICE_ID, \n");
        sql.append("  " + riCommCritTable + ".MACHINE_CAPABLE AS MACHINE_CAPABLE2, \n"); // 79
        sql.append("  " + riCommCritTable + ".MACHINE_DATA_RETRIEVAL_METHOD AS MACHINE_DATA_RETRIEVAL_METHOD2, \n");
        sql.append("  " + riCommCritTable + ".MACHINE_DATA_DEVICE_ID AS MACHINE_DATA_DEVICE_ID2, \n");
        sql.append("  RI_CRITERIA.REFERENCE_LOCATION AS REFERENCE_LOCATION, \n"); // 82
        sql.append("  " + riCommCritTable + ".REFERENCE_LOCATION AS REFERENCE_LOCATION2, \n");
        sql.append("  RI_CRITERIA.CLASSIFICATION AS CLASSIFICATION, \n"); // 84
        sql.append("  " + riCommCritTable + ".CLASSIFICATION AS CLASSIFICATION2, \n");
        sql.append("  RI_CRITERIA.FIRSTARTICLE AS FIRSTARTICLE, \n"); // 86
        sql.append("  " + riCommCritTable + ".FIRSTARTICLE AS FIRSTARTICLE2, \n");
        sql.append("  RI_CRITERIA.MACHINE_DATA_TEST_NAME AS MACHINE_DATA_TEST_NAME, \n"); //88
        sql.append("  " + riCommCritTable + ".MACHINE_DATA_TEST_NAME AS MACHINE_DATA_TEST_NAME_2, \n");
        sql.append("  RI_CRITERIA.TOOL_NUMBERS_REQUIRED AS TOOL_NUMBERS_REQUIRED, \n"); //90
        sql.append("  RI_CRITERIA.MINIMUM_NUMBER_TOOLS_REQUIRED AS MINIMUM_NUMBER_TOOLS_REQUIRED, \n"); //91
        sql.append("  " + riCommCritTable + ".TOOL_NUMBERS_REQUIRED AS TOOL_NUMBERS_REQUIRED2, \n"); //92
        sql.append("  " + riCommCritTable + ".MINIMUM_NUMBER_TOOLS_REQUIRED AS MINIMUM_NUMBER_TOOLS_REQUIRED2, \n"); //93
        sql.append("  RI_CRITERIA.GDT_PRIMARY AS GDT_PRIMARY, \n"); //94
        sql.append("  " + riCommCritTable + ".GDT_PRIMARY AS GDT_PRIMARY_2, \n"); // 95
        sql.append("  RI_CRITERIA.GDT_DESCRIPTION AS GDT_DESCRIPTION, \n"); //96
        sql.append("  " + riCommCritTable + ".GDT_DESCRIPTION AS GDT_DESCRIPTION_2, \n"); // 97
        sql.append("  RI_CRITERIA.NEGATIVE_TOLERANCE AS NEGATIVE_TOLERANCE, \n"); //98
        sql.append("  " + riCommCritTable + ".NEGATIVE_TOLERANCE AS NEGATIVE_TOLERANCE_2, \n"); // 99
        sql.append("  RI_CRITERIA.BILATERAL_TOLERANCE AS BILATERAL_TOLERANCE, \n"); //100
        sql.append("  " + riCommCritTable + ".BILATERAL_TOLERANCE AS BILATERAL_TOLERANCE_2, \n"); // 101
        sql.append("  RI_CRITERIA.POSITIVE_TOLERANCE AS POSITIVE_TOLERANCE, \n"); //102
        sql.append("  " + riCommCritTable + ".POSITIVE_TOLERANCE AS POSITIVE_TOLERANCE_2, \n"); // 103
        sql.append("  RES.K_CRITERION,  \n"); //104
        sql.append("  RES.F_CRITERION,  \n"); //105
        sql.append("  RES.K_QUALITY_INDEX,  \n"); //106
        sql.append("  RES.F_VALUE,  \n"); //107
        sql.append("  RES.CRIT_IS_100_PCT_REQUIRED,  \n"); //108
        sql.append("  RI_CRITERIA.ACCOUNTABILITY AS ACCOUNTABILITY, \n"); //109
        sql.append("  " + riCommCritTable + ".ACCOUNTABILITY AS ACCOUNTABILITY_2, \n"); // 110
        if (!"S".equals(inspOrigin)) {
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                sql.append("  TO_CHAR(RES.CHAR_DIMENSION_PROPERTIES) AS CHAR_DIMENSION_PROPERTIES, \n"); // 111
            } else {
                sql.append("  RES.CHAR_DIMENSION_PROPERTIES AS CHAR_DIMENSION_PROPERTIES, \n"); // 111
            }
        }
        sql.append("  RES.MEAN,  \n");
        sql.append("  RES.INT_CRIT_TYPE  \n");

        sql.append(String.format("FROM %s RES \n", resultTable));
        joinPortionOfGetCritariaListSQL(sql, riCommCritTable, snField);
        sql.append("ORDER BY CRIT_CODE_ORDER, RI_NUM_RESULT.NUM_RESULT_SN ASC ");

        logger.debug("getRiCriteriaRecords: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("busUnit", buList.get(0));
        query.setParameterList("buList", buList);
        query.setParameter("risn", risn);

        List<Object[]> queryResponse = query.list();

        for(Object item[] : queryResponse) {
            RICriteriaRecordDTO dto = new RICriteriaRecordDTO();

            dto.setRiResultPk(((BigDecimal)item[0]).longValue());
            if(item[1] != null) {
                dto.setAql((BigDecimal)item[1]);
            }

            // businessUnit item[2]
            if(item[2] != null) {
                dto.setBusinessUnit((String)item[2]);
            }

            if(item[3] != null) {
                dto.setChildNcsn((BigDecimal)item[3]);
            }
            dto.setCritCode((String)item[4]);
            // critCodeOrder item[5]
            // critGroupOrder item[6]
            if(item[7] != null) {
                dto.setCritRev(((BigDecimal)item[7]).longValue());
            }
            dto.setCritType((String)item[8]);
            dto.setCurrentLevel((String)item[9]);
            dto.setDefectCode((String)item[10]);
            dto.setDefectLocation((String)item[11]);
            if(item[12] != null) {
                dto.setFailQty((BigDecimal)item[12]);
            }
            dto.setFaiComplete((String)item[13]);
            dto.setInspectionLevel((String)item[14]);
            dto.setLoginId((String)item[15]);
            dto.setOriginatingBusinessUnit((String)item[16]);
            if(item[17] != null) {
                dto.setPassQty((BigDecimal)item[17]);
            }
            dto.setPlanCode((String)item[18]);
            if(item[19] != null) {
                dto.setRejectQty((BigDecimal)item[19]);
            }
            if(item[20] != null) {
                dto.setSampleSize((BigDecimal)item[20]);
            }
            dto.setSkillLevel((String)item[21]);
            dto.setOperationStatus((String)item[27]);
            if(item[30] != null) {
                dto.setRevisionDate((Date)item[30]);
            }
            dto.setSerialNum((String)item[38]);
            dto.setPiece((String)item[39]);
            if(item[40] != null) {
                dto.setMeasure((BigDecimal)item[40]);
            }
            dto.setMeasurementType((String)item[51]);
            dto.setAttribute((String)item[52]);
            dto.setActionCode((String)item[53]);
            dto.setFindingCode((String)item[54]);
            if(item[55] != null) {
                dto.setRiNumResultPk(((BigDecimal)item[55]).longValue());
            }
            if(item[56] != null) {
                dto.setResultMtsn(((BigDecimal)item[56]).longValue());
            }
            if(item[57] != null) {
                dto.setCritSn(((BigDecimal)item[57]).longValue());
            }
            dto.setNcStatus((String)item[58]);
            dto.setNumCritType((String)item[61]);
            // handle 'blank' criteria
            if("X".equals(dto.getCritType())) {
                if(item[62] != null) {
                    dto.setInstMtsn(((BigDecimal)item[62]).longValue());
                }
                if(StringUtils.isNotEmpty((String)item[63])) {
                    dto.setCritDesc((String)item[63]);
                }

            }
            // result instructions attachment group
            if(item[68] != null) {
                dto.setInstAttachmentGrp(((BigDecimal)item[68]).longValue());
            }
            dto.setFaiResultTrace((String)item[69]);
            if(item[72] != null) {
                dto.setResultAttachmentGrp(((BigDecimal)item[72]).longValue());
            }
            dto.setNumResultSn(!isNull(item[75]) ? Long.valueOf(((Number)item[75]).toString()) : 0);

            if(item[22] != null) {
                // RI_CRITERIA
                dto.setAttachmentGrp(((BigDecimal)item[22]).longValue());
                dto.setAttachmentGrpTemplate(((BigDecimal)item[23]).longValue());
                dto.setAttachmentGrpViewable(((BigDecimal)item[24]).longValue());
                dto.setComponentPartNumber((String)item[25]);
                dto.setComponentPartDesc((String)item[26]);
                if(!"X".equals(dto.getCritType())) {
                    dto.setInstMtsn(!isNull(item[28]) ? ((BigDecimal)item[28]).longValue() : 0);
                }
                dto.setMeasurementReq((String)item[29]);

                if(item[41] != null) {
                    dto.setSpecMin((BigDecimal)item[41]);
                }
                if(item[43] != null) {
                    dto.setTarget((BigDecimal)item[43]);
                }
                if(item[45] != null) {
                    dto.setSpecMax((BigDecimal)item[45]);
                }
                dto.setUnits2((String)item[47]);
                if(item[49] != null) {
                    dto.setMinDecimalPrecision(((BigDecimal)item[49]).longValue());
                }
                if(!"X".equals(dto.getCritType())) {
                    dto.setCritDesc((String)item[59]);
                }
                dto.setPreloadQtyType((String)item[64]);
                if(item[66] != null) {
                    dto.setNumberRowsPerPiece(((BigDecimal)item[66]).longValue());
                }
                dto.setToleranceType((String)item[70]);
                dto.setSpcCritSn(!isNull(item[73]) ? Long.valueOf(((Number)item[73]).toString()) : null);
                dto.setMachineCapable((String)item[76]);
                dto.setMachineDataRetrievalMethod((String)item[77]);
                dto.setMachineDataDeviceId((String)item[78]);
                dto.setReferenceLocation((String) item[82]);
                dto.setClassification((String) item[84]);
                dto.setFirstarticle((String) item[86]);
                dto.setMachineDataTestName((String) item[88]);
                dto.setToolNumbersRequired((String) item[90]);
                dto.setMinimumNumberToolsRequired(!isNull(item[91]) ? Long.valueOf(((Number)item[91]).toString()) : null);
                dto.setGdtPrimary((String) item[94]);
                dto.setGdtDescription((String) item[96]);
                if(item[98] != null) {
                    dto.setNegativeTolerance((BigDecimal)item[98]);
                }
                if(item[100] != null) {
                    dto.setBilateralTolerance((BigDecimal)item[100]);
                }
                if(item[102] != null) {
                    dto.setPositiveTolerance((BigDecimal)item[102]);
                }
                if (!"S".equals(inspOrigin) && !isNull(item[104])) {
                    dto.setCharDimensionProperties((String) item[96]);
                }
                if (!isNull(item[109])) {
                    dto.setAccountability((String) item[109]);
                }
            } else if(item[31] != null) {
                // RI_COMM_CRIT
                dto.setAttachmentGrp(((BigDecimal)item[31]).longValue());
                dto.setAttachmentGrpTemplate(((BigDecimal)item[32]).longValue());
                dto.setAttachmentGrpViewable(((BigDecimal)item[33]).longValue());
                if(!"X".equals(dto.getCritType())) {
                    dto.setInstMtsn(!isNull(item[35]) ? ((BigDecimal)item[35]).longValue() : 0);
                }
                dto.setMeasurementReq((String)item[36]);

                if(item[42] != null) {
                    dto.setSpecMin((BigDecimal)item[42]);
                }
                if(item[44] != null) {
                    dto.setTarget((BigDecimal)item[44]);
                }
                if(item[46] != null) {
                    dto.setSpecMax((BigDecimal)item[46]);
                }
                dto.setUnits2((String)item[48]);
                if(item[50] != null) {
                    dto.setMinDecimalPrecision(((BigDecimal)item[50]).longValue());
                }
                if(!"X".equals(dto.getCritType())) {
                    dto.setCritDesc((String)item[60]);
                }
                dto.setPreloadQtyType((String)item[65]);
                if(item[67] != null) {
                    dto.setNumberRowsPerPiece(((BigDecimal)item[67]).longValue());
                }
                dto.setToleranceType((String)item[71]);
                dto.setSpcCritSn(!isNull(item[74]) ? Long.valueOf(((Number)item[74]).toString()) : null);
                dto.setMachineCapable((String)item[79]);
                dto.setMachineDataRetrievalMethod((String)item[80]);
                dto.setMachineDataDeviceId((String)item[81]);
                dto.setReferenceLocation((String) item[83]);
                dto.setClassification((String) item[85]);
                dto.setFirstarticle((String) item[87]);
                dto.setMachineDataTestName((String) item[89]);
                dto.setToolNumbersRequired((String) item[92]);
                dto.setMinimumNumberToolsRequired(!isNull(item[93]) ? Long.valueOf(((Number)item[93]).toString()) : null);
                dto.setGdtPrimary((String) item[95]);
                dto.setGdtDescription((String) item[97]);
                if(item[99] != null) {
                    dto.setNegativeTolerance((BigDecimal)item[99]);
                }
                if(item[101] != null) {
                    dto.setBilateralTolerance((BigDecimal) item[101]);
                }

                if(item[103] != null) {
                    dto.setPositiveTolerance((BigDecimal)item[103]);
                }
                if (!isNull(item[110])) {
                    dto.setAccountability((String) item[110]);
                }
            }
            if(item[104] != null) {
                dto.setkCriterion((BigDecimal)item[104]);
            }
            if(item[105] != null) {
                dto.setfCriterion((BigDecimal)item[105]);
            }
            if(item[106] != null) {
                dto.setkQualityIndex((BigDecimal)item[106]);
            }
            if(item[107] != null) {
                dto.setfValue((BigDecimal)item[107]);
            }
            dto.setCritIs100PctRequired((String) item[108]);
            int i = 111;
            if (!"S".equals(inspOrigin)) {
                if (!isNull(item[i])) {
                    dto.setCharDimensionProperties((String) item[i]);
                }
                i++;
            }
            dto.setMean((BigDecimal) item[i++]);
            dto.setIntCritType((String) item[i]);

            response.add(dto);
        }

        return response;
    }

    public List<InspectionPlanDTO> getInspectionPlanForDefaultCriteria(Session session, List<String> businessUnits, String parentBU) {

        List<InspectionPlanDTO> response = new ArrayList<>();

            StringBuilder sql = new StringBuilder(512);
            //CRIT_TYPE = 'S' - Specific
            sql.append("SELECT RIC.CRIT_CODE, RIC.CRIT_DESC, 'S' as CRIT_TYPE, ");
            sql.append(" RIC.CRIT_REV, RIC.SKILL_LEVEL, RIC.PLAN_CODE, ");
            sql.append(" RIC.AQL, RIC.SAMPLE_SIZE, RIC.MEASUREMENT_REQ, ");
            sql.append(" RIC.MANUFACTURER, RIC.INST_MTSN, NULL AS RECEIVER_NUM,  ");
            sql.append(" RIC.DISPLAY_ORDER, RIC.INSPECTION_LEVEL, RIC.DEFECT_LOCATION, ");
            sql.append(" RIC.CLASSIFICATION, RIC.CRIT_STATUS, RIC.COMPONENT_PART_NUMBER, ");
            sql.append(" GIM.PART_DESC, RIC.REFERENCE_LOCATION, RIC.WHO_MODIFIED, ");
            sql.append(" RIC.CRIT_DATE, RIC.BUSINESS_UNIT, RIC.ATTACHMENT_GRP, ");
            sql.append(" RIC.ATTACHMENT_GRP_TEMPLATE, RIC.ATTACHMENT_GRP_VIEWABLE, \n");
            sql.append(" RIC.PRELOAD_QTY_TYPE, RIC.CRIT_SN, \n");
            sql.append(" RIC.SPEC_MIN, RIC.TARGET, RIC.SPEC_MAX, RIC.UNITS2, ");
            sql.append(" RIC.MIN_DECIMAL_PRECISION, RIC.MEASUREMENT_TYPE, ");
            sql.append(" RIC.PERCENT_QTY, RIC.NUMBER_ROWS_PER_PIECE, \n");
            sql.append(" RIC.QUANTITY_COUNT, \n");
            sql.append(" RIC.QUANTITY, \n");
            sql.append(" RIC.PERIOD_TYPE, \n");
            sql.append(" RIC.DATE_NEXT_LOAD, \n");
            sql.append(" RIC.DATE_EXPIRES, \n");
            sql.append(" RIC.QUANTITY_TYPE, \n");
            sql.append(" RIC.TOLERANCE_TYPE, \n");
            sql.append(" RIC.FIRSTARTICLE, \n");
            sql.append(" RIC.MACHINE_CAPABLE, \n");
            sql.append(" RIC.MACHINE_DATA_RETRIEVAL_METHOD, \n");
            sql.append(" RIC.MACHINE_DATA_DEVICE_ID, \n");
            sql.append(" RIC.MACHINE_DATA_TEST_NAME, \n");
            sql.append(" RIC.ACCOUNTABILITY \n");
            sql.append("FROM RI_CRITERIA RIC \n");
            sql.append("LEFT JOIN G_ITEM_MASTER GIM ON GIM.PART_NUMBER = RIC.PART_NUMBER AND GIM.BUSINESS_UNIT IN ( :businessUnits ) \n");
            sql.append("WHERE (RIC.BUSINESS_UNIT = :parentBU) \n");
            sql.append(" AND (RIC.CRIT_STATUS = 'A') \n");
            sql.append(" AND (RIC.R_STATUS = 'A') \n");
            sql.append(" AND (RIC.CRIT_CODE = 'DFLT') \n");

            sql.append("ORDER BY DISPLAY_ORDER");

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameterList("businessUnits", businessUnits);
            query.setParameter("parentBU", parentBU);

            List<Object[]> qryResponse = query.list();

            qryResponse.stream().map((item) -> {
                try {
                    return new InspectionPlanDTO(item);
                } catch (Exception e) {
                    throw new RuntimeException(e.getMessage(), e);
                }
            }).forEachOrdered((dto) -> {
                response.add(dto);
            });
//        }

        return response;
    }

    @Transactional
    public Map<Long, List<ReceivingInspectionRecordDTO>> queryRiListPagination(List<String> buList, QueryOptionsDTO qOptions, String def1, String def2, String customer, String rStatus,
                                                                  Map<String, String> loadOptions, Boolean exportingData, String loginId) {
        Map<Long, List<ReceivingInspectionRecordDTO>> resultMap = new HashMap<>();
        Session session = sessionFactory.getCurrentSession();
        Long skipRows = 0L;
        Long takeRows = 0L;
        Long totalCount = 0L;
        String filterString = "";
        String lockString = "";
        String currentDate = "";

        //test purpose - delete it after testing
        if(loadOptions == null) {
            loadOptions = new HashMap<>();
        }

        ArrayList<Pair<String, String>> sortOptions = new ArrayList<>();
        if (loadOptions.containsKey("sort")) {
            sortOptions = paginationUtilDAO.getSortOptions(loadOptions.get("sort"));
        }
        if (loadOptions.containsKey("filter")) {
            Map<String, Map<String,String>> columnMapping = ReceivingInspectionRecordColumns.toMap();
            filterString = paginationUtilDAO.getFilterString(loadOptions.get("filter"), columnMapping);
        }
        if (loadOptions.size() > 0 && !isNull(loadOptions.get("take"))) {
            takeRows = Long.parseLong(loadOptions.get("take"));
        }
        if (loadOptions.size() > 0 && !isNull(loadOptions.get("skip"))) {
            skipRows = Long.parseLong(loadOptions.get("skip"));
        }

        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            lockString = "WITH (NOLOCK)";
            currentDate = "GETDATE()";
        } else {
            currentDate = "SYSDATE";
        }

        StringBuilder sql = new StringBuilder(4096);
        sql.append("With  ");
        CteQueryResponseDTO businessUnitsCte = paginationUtilDAO.getBusinessUnitsCTE("BusinessUnits", lockString);
        sql.append(businessUnitsCte.getQueryString() + ",");
        CteQueryResponseDTO countryCodesByLoginIdCte = PaginationUtilDAO.getCountryCodeByLoginIdCTE("CountryCodesByLoginId", lockString);
        sql.append(countryCodesByLoginIdCte.getQueryString() + ",");
        CteQueryResponseDTO itemMasterCte = PaginationUtilDAO.getItemMastersCTE("ItemMasterInfo", lockString, "IP_RECORD", "PART_NUMBER", false, businessUnitsCte.getCteName());
        sql.append(itemMasterCte.getQueryString() + ",");
        CteQueryResponseDTO securityGroupCte = paginationUtilDAO.getSecurityGroupInfoCTE("SecurityGroupInfo", lockString);
        sql.append(securityGroupCte.getQueryString() + ",");
        CteQueryResponseDTO exportControlActiveCte = paginationUtilDAO.getExportControlActiveCTE("ExportControlActive", lockString);
        sql.append(exportControlActiveCte.getQueryString() + ",");
        CteQueryResponseDTO exportLicenseCte = paginationUtilDAO.getExportLicensesCTE("ExportLicenses", lockString, currentDate, businessUnitsCte.getCteName());
        sql.append(exportLicenseCte.getQueryString() + ",");
        CteQueryResponseDTO finalRiListCTE = new CteQueryResponseDTO();
        CteQueryResponseDTO initialInspectionListCTE = getBaseSelectionRIListCTE("InitialRIListCTE", lockString, qOptions, def1, def2, buList.get(0), customer, rStatus, filterString);
        sql.append(initialInspectionListCTE.getQueryString() + ",");
        finalRiListCTE = initialInspectionListCTE;

        if(!qOptions.getSelects().isEmpty() && qOptions.getSelects().stream()
                .anyMatch(dto -> "RI_TRANSACT_SN".equals(dto.getSelectAs()))){
            CteQueryResponseDTO deduplicatedRiListCTE = getDeduplicatedRIListCTE("DeduplicatedRIListCTE", initialInspectionListCTE.getCteName());
            sql.append(deduplicatedRiListCTE.getQueryString() + ",");
            finalRiListCTE = deduplicatedRiListCTE;
        }





        CteQueryResponseDTO exportUnrestrictedInspectionListCte = getRiListAfterFilteringExportUnrestrictedCTE(lockString, initialInspectionListCTE.getCteName(), itemMasterCte.getCteName(), exportControlActiveCte.getCteName(),
                securityGroupCte.getCteName(), countryCodesByLoginIdCte.getCteName(), exportLicenseCte.getCteName());

        sql.append(exportUnrestrictedInspectionListCte.getQueryString() + "\n");

        final String queryAlias = "PR";
        sql.append(paginationUtilDAO.getPaginatedResultsQueryString(finalRiListCTE.getCteName(), queryAlias));

        if (isListNullOrEmpty(sortOptions)) {
            sql.append(" ORDER BY " + queryAlias + ".RI_RECORD_PK DESC \n");
        } else {
            for (int i = 0; i< sortOptions.size(); i++) {
                String sortSelector = sortOptions.get(i).getLeft();
                String sortOrder = sortOptions.get(i).getRight();
                Map<String, String> columnInfo = ReceivingInspectionRecordColumns.getMappedColumn(sortSelector);
                if (columnInfo == null) {
                    columnInfo = DynamicColumnManager.getDynamicColumnProperties(sortSelector);
                }
                sql.append(paginationUtilDAO.getSortQueryString(columnInfo, sortOrder, "PR", i == 0));
                sql.append("\n");
            }
        }

        if(exportingData != null && !exportingData) {
            paginationUtilDAO.getSkipAndTakeRowQueryString(loadOptions, sql);
        }

        logger.debug("queryRIList: " + sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());


        query.setParameter("busUnit", buList.get(0));
        query.setParameter("businessUnit", buList.get(0));
        query.setParameterList("buList", buList);

        Map<String, List> vars = qOptions.getLists();
        for(String key : vars.keySet()) {
            query.setParameterList(key, vars.get(key));
        }
        Map<String, Date> dates = qOptions.getDates();
        for(String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }

        query.setParameter("loginId", loginId);
        if(exportingData != null && !exportingData) {
            query.setParameter("skipRows", skipRows);
            if(takeRows != null && takeRows > 0) {
                query.setParameter("takeRows", takeRows);
            }
        }

        List<Object[]> queryResponse = query.list();
        List<ReceivingInspectionRecordDTO> records = new ArrayList<>();
        Date d = dateUtils.getCurrentUTCDate();
        for(Object item[] : queryResponse) {
            ReceivingInspectionRecordDTO newRec = arrayToRIRecord( item, qOptions.getSelects(), d );
            records.add( newRec );
        }

        totalCount = records.size() > 0 ? records.get(0).getTotalCount() : 0;
        resultMap.put(totalCount, records);

        return  resultMap;
    }

    public CteQueryResponseDTO getBaseSelectionRIListCTE(String cteName, String lockString, QueryOptionsDTO qOptions,  String def1, String def2, String businessUnit, String customer, String rStatus, String filterString) {
        String defVal = def1 == null ? "N/A" : def1;
        String defRevVal = def2 == null ? "N/A" : def2;
        RiSetupResponseDTO riSetup = getRiSetup(businessUnit);

        List<SelectDTO> selects = qOptions.getSelects();
        StringBuilder sql = new StringBuilder(512);
        sql.append(" " + cteName + " AS (\n");

        riSelect( sql );

        // handle selection additions here
        for(SelectDTO s : selects) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");

        sql.append("FROM RI_RECORD \n");
        sql.append("LEFT JOIN G_ITEM_MASTER " + lockString + "  ON G_ITEM_MASTER.PART_NUMBER = RI_RECORD.PART_NUMBER AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :buList ) \n");
        sql.append("LEFT JOIN AC_IDS " + lockString + "  ON AC_IDS.LOGINID = RI_RECORD.INSP_BY \n");
        sql.append("LEFT JOIN RI_PO_LINE_ITEM " + lockString + "  ON RI_PO_LINE_ITEM.PO_NUMBER = RI_RECORD.PO_NUMBER \n");
        sql.append("    AND RI_PO_LINE_ITEM.PO_LINE = RI_RECORD.LINE_NUMBER \n");
        sql.append("    AND RI_PO_LINE_ITEM.RELEASE_NUM = RI_RECORD.RELEASE_NUM \n");
        sql.append("    AND RI_PO_LINE_ITEM.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN G_VENDOR " + lockString + "  ON G_VENDOR.V_NUMBER = RI_RECORD.SUPPLIER AND G_VENDOR.BUSINESS_UNIT IN ( :buList ) \n");
        sql.append("LEFT JOIN RI_MASTER " + lockString + "  ON (RI_MASTER.PART_NUMBER = RI_RECORD.PART_NUMBER) \n");
        sql.append("    AND (RI_MASTER.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT) \n");
        sql.append("    AND (RI_MASTER.R_STATUS = 'A') \n");
        if(riSetup.getRiSetup().getIgnorePartRev().equals("T")){
            sql.append("    AND ( (RI_MASTER.PART_REVISION = '").append(defRevVal).append("')) \n");
        } else{
            sql.append("    AND ( (RI_MASTER.PART_REVISION = RI_RECORD.PART_REVISION) ) \n");
        }
        sql.append("    AND ( (RI_MASTER.MANUFACTURER = RI_RECORD.MANUFACTURER) \n");
        sql.append("      OR (RI_RECORD.MANUFACTURER IS NULL AND RI_MASTER.MANUFACTURER = '").append(defVal).append("')) \n");
        sql.append("    AND ( (RI_MASTER.SUPPLIER = RI_RECORD.SUPPLIER)\n");
        sql.append("      OR ( (RI_RECORD.SUPPLIER IS NULL) AND (RI_MASTER.SUPPLIER = '").append(defVal).append("'))) \n");
        sql.append("    AND (   (RI_MASTER.SITE_CODE = RI_RECORD.SITE_CODE) \n");
        sql.append("      OR ( (RI_RECORD.SITE_CODE IS NULL) AND (RI_MASTER.SITE_CODE = '").append(defVal).append("'))) \n");
        sql.append("    AND ( RI_MASTER.USE_AS_SKIP_LOT = 'T' ) \n");
        sql.append("LEFT JOIN RI_SKIP_LOT_TMPL ON (RI_SKIP_LOT_TMPL.PART_GROUP = RI_RECORD.PART_GROUP) \n");
        sql.append("    AND (RI_SKIP_LOT_TMPL.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT OR RI_SKIP_LOT_TMPL.BUSINESS_UNIT = 'NULL') \n");
        sql.append("    AND (RI_SKIP_LOT_TMPL.R_STATUS = 'A') \n");
        sql.append("    AND (RI_SKIP_LOT_TMPL.SKIP_FREQUENCY > 0) \n");
        sql.append("LEFT JOIN G_PROJECT ON G_PROJECT.PROJECT = RI_RECORD.WDS_PROJECT AND G_PROJECT.BUSINESS_UNIT IN ( :buList ) \n" );
        sql.append("LEFT JOIN G_CUSTOMER ON (G_CUSTOMER.CUSTOMER_NUMBER = RI_RECORD.CUSTOMER_NUMBER) \n");
        sql.append("    AND (G_CUSTOMER.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT) \n");

        for(String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append("\n");
        }

        if(!isNullorEmpty(rStatus) && "I".equals(rStatus)) {
            sql.append("WHERE RI_RECORD.R_STATUS = 'I' \n");
        } else {
            sql.append("WHERE RI_RECORD.R_STATUS = 'A' \n");
        }
        sql.append("  AND RI_RECORD.BUSINESS_UNIT = :busUnit \n");
        if(!isNull(customer) && !customer.isEmpty()) {
            sql.append("    AND (RI_RECORD.CUSTOMER_NUMBER = :customer) \n");
        }
        //37429/37789 - Find out if query criterias has RECEIVER number
        boolean hasReceiver = false;
        for(String crit : qOptions.getCriteria()) {
            if(crit.contains("RI_RECORD.RECEIVER_NUM =")) {
                sql.append("AND \n");
                hasReceiver = true;
                break;
            }
        }

        for(String crit : qOptions.getCriteria()) {
            if(hasReceiver) {
                //37429/37789 - If querying by receiver number then ignore all other criteria except Project Control criteria
                if(crit.contains("RI_RECORD.RECEIVER_NUM =") || crit.contains("RI_RECORD.WDS_PROJECT IN") ) {
                    crit = crit.replace("AND RI_RECORD.RECEIVER_NUM =", "RI_RECORD.RECEIVER_NUM =");
                    crit = crit.replace("OR RI_RECORD.RECEIVER_NUM =", "RI_RECORD.RECEIVER_NUM =");
                    sql.append(crit);
                    sql.append("\n");
                }
            } else {
                sql.append(crit);
                sql.append("\n");
            }
        }
        if (!filterString.isEmpty()) {
            sql.append(" AND ( \n");
            sql.append(filterString);
            sql.append(" )\n");
        }
        sql.append(")");

        logger.debug( "getListRI: " + sql.toString() );
        return new CteQueryResponseDTO(sql.toString(), cteName);
    }

    /**
     * Creates a CTE to deduplicate RI records based on RI_RECORD_PK and RI_TRANSACT_SN.
     * This method handles the deduplication of receiving inspection records by ensuring
     * only one record is returned for each unique combination of RI_RECORD_PK and RI_TRANSACT_SN.
     *
     * @param cteName The name for the CTE
     * @param sourceCte The source CTE to deduplicate
     * @return A CteQueryResponseDTO containing the SQL for the deduplication CTE
     */
    public CteQueryResponseDTO getDeduplicatedRIListCTE(String cteName, String sourceCte) {
        StringBuilder sql = new StringBuilder(512);
        sql.append(" ").append(cteName).append(" AS (\n");
        sql.append("    SELECT PR.* FROM (\n");
        sql.append("        SELECT t.*, \n");

        // Use ROW_NUMBER() to identify duplicates based on RI_RECORD_PK and RI_TRANSACT_SN
        sql.append("               ROW_NUMBER() OVER (PARTITION BY t.RI_RECORD_PK, t.RI_TRANSACT_SN \n");
        sql.append("                               ORDER BY t.RI_RECORD_PK) AS RN \n");

        sql.append("        FROM ").append(sourceCte).append(" t \n");
        sql.append("    ) PR \n");
        sql.append("    WHERE PR.RN = 1 \n");
        sql.append(")\n");

        CteQueryResponseDTO response = new CteQueryResponseDTO();
        response.setCteName(cteName);
        response.setQueryString(sql.toString());
        return response;
    }

    private void riSelect(StringBuilder sql){
        sql.append("SELECT DISTINCT RI_RECORD.RECEIVER_NUM, \n");               // 0
        sql.append("  RI_RECORD.RISN, \n");
        sql.append("  RI_RECORD.INSP_ORIGIN, \n");
        sql.append("  RI_RECORD.INSP_STATUS, \n");
        sql.append("  RI_RECORD.INSP_PRIORITY, \n");
        sql.append("  RI_RECORD.PART_NUMBER, \n");                              // 5
        sql.append("  RI_RECORD.LOT_QTY, \n");
        sql.append("  RI_RECORD.PART_CRITICALITY_CODE, \n");
        sql.append("  RI_RECORD.PART_FAMILY, \n");
        sql.append("  RI_RECORD.SUPPLIER, \n");
        sql.append("  RI_RECORD.SITE_CODE, \n");                                // 10
        sql.append("  RI_RECORD.SUPPLIER_PART_NUMBER, \n");
        sql.append("  RI_RECORD.MANUFACTURER, \n");
        sql.append("  RI_RECORD.MFG_PART_NUMBER, \n");
        sql.append("  RI_RECORD.MFG_CAGE_CODE, \n");
        sql.append("  RI_RECORD.DUE_DATE,\n");                                  // 15
        sql.append("  RI_RECORD.UNIT_OF_MEASURE, \n");
        sql.append("  RI_RECORD.PO_NUMBER, \n");
        sql.append("  RI_RECORD.RELEASE_NUM, \n");
        sql.append("  RI_RECORD.LINE_NUMBER, \n");
        sql.append("  RI_RECORD.PURCH_PRICE, \n");                              // 20
        sql.append("  RI_RECORD.RECEIPT_LINE, \n");
        sql.append("  RI_RECORD.INSP_BY, \n");
        sql.append("  RI_RECORD.DATE_INSP,\n");
        sql.append("  RI_RECORD.QTY_ACCEPTED,\n");
        sql.append("  RI_RECORD.QTY_REJECTED,\n");                              // 25
        sql.append("  RI_RECORD.QTY_MRB, \n");
        sql.append("  RI_RECORD.QTY_SCRAP, \n");
        sql.append("  RI_RECORD.QTY_DESTROYED, \n");
        sql.append("  RI_RECORD.FACTORY_CODE, \n");
        sql.append("  RI_RECORD.COUNTRY, \n");                                  // 30
        sql.append("  RI_RECORD.COUNTRY_OF_MELT, \n");
        sql.append("  RI_RECORD.WORK_ORDER, \n");
        sql.append("  RI_RECORD.STEP_ORDER, \n");
        sql.append("  RI_RECORD.STEP_ORDER_DESC, \n");
        sql.append("  RI_RECORD.LOCATION, \n");                                 // 35
        sql.append("  RI_RECORD.PART_BUYER, \n");
        sql.append("  RI_RECORD.WAREHOUSE, \n");
        sql.append("  RI_RECORD.DATE_COMPLETED, \n");
        sql.append("  RI_RECORD.WDS_PROJECT, \n");
        sql.append("  RI_RECORD.CONTRACT,\n");                                  // 40
        sql.append("  RI_RECORD.PART_REVISION,\n");
        sql.append("  RI_RECORD.QTY_OPEN, \n");
        sql.append("  RI_RECORD.INSP_REQUIRED, \n");
        sql.append("  RI_RECORD.DATE_REC, \n");
        sql.append("  RI_RECORD.TIME_SPENT, \n");                               // 45
        sql.append("  RI_RECORD.COMM_REF_NUM, \n");
        sql.append("  RI_RECORD.PART_GROUP, \n");
        sql.append("  RI_RECORD.CURRENT_OPERATION, \n");
        sql.append("  RI_RECORD.CURRENT_OPER_DESC, \n");
        sql.append("  RI_RECORD.HOST_ORDER_NUMBER, \n");                        // 50
        sql.append("  RI_RECORD.IS_SERIALIZED, \n");
        sql.append("  RI_RECORD.SRC_DATE_INSERTED,\n");
        sql.append("  RI_RECORD.IITYPE, \n");
        sql.append("  RI_RECORD.STARTED_BY, \n");
        sql.append("  RI_RECORD.WHO_MODIFIED, \n");                             // 55
        sql.append("  RI_RECORD.AUTO_RECEIVER, \n");
        sql.append("  RI_RECORD.PROGRAM_CODE, \n");
        sql.append("  RI_RECORD.REINSPECT, \n");
        sql.append("  RI_RECORD.HAS_INSPECTOR_ATTACH, \n");
        sql.append("  RI_RECORD.ARD_NUMBER, \n");                               // 60
        sql.append("  RI_RECORD.DATE_CREATED, \n");
        sql.append("  RI_RECORD.SALES_ORDER_NUMBER, \n");
        sql.append("  RI_RECORD.SALES_ORDER_LINE_NUMBER, \n");
        sql.append("  RI_RECORD.CUSTOMER_NUMBER, \n");
        sql.append("  RI_RECORD.HOST_ORGANIZATION, \n");                        // 65
        sql.append("  RI_RECORD.SRCSN, \n");
        sql.append("  RI_RECORD.IS_LOT_CONTROLLED, \n");
        sql.append("  RI_MASTER.USE_AS_SKIP_LOT, \n");
        sql.append("  RI_MASTER.LOTS_SKIPPED, \n");
        sql.append("  RI_MASTER.SKIP_FREQUENCY, \n");                           // 70
        sql.append("  RI_MASTER.QUAL_LOTS_COMPL, \n");
        sql.append("  RI_MASTER.QUAL_LOTS_REQ, \n");
        sql.append("  RI_MASTER.LAST_INSPECTION, \n");
        sql.append("  RI_MASTER.OVERRIDE_DAYS, \n");
        sql.append("  RI_MASTER.FORCE_F_ON_NEXT_R, \n");                        // 75
        sql.append("  RI_MASTER.USE_AS_FIRST_RCPT, \n");
        sql.append("  RI_MASTER.FIRST_DATE, \n");
        sql.append("  RI_SKIP_LOT_TMPL.SKIP_FREQUENCY AS T_SKIP_FREQ, \n");
        sql.append("  RI_SKIP_LOT_TMPL.QUAL_LOTS_REQ AS T_QUAL_LOTS_REQ, \n");
        sql.append("  AC_IDS.FIRSTNAME, \n");                                   // 80
        sql.append("  AC_IDS.LASTNAME, \n");
        sql.append("  G_ITEM_MASTER.PART_DESC, \n");
        sql.append("  G_ITEM_MASTER.PART_IS_ON_HOLD, \n");
        sql.append("  RI_PO_LINE_ITEM.CONTRACT_HEADER, \n");
        sql.append("  RI_PO_LINE_ITEM.CONTRACT_LINE_ITEM, \n");                 // 85
        sql.append("  RI_PO_LINE_ITEM.PRIORITY_RATING, \n");
        sql.append("  G_VENDOR.V_NAME, \n");
        sql.append("  RI_RECORD.SHELF_LIFE_EXPIRE, \n");
        sql.append("  G_VENDOR.SR_CATEGORY, \n");
        sql.append("  RI_RECORD.RI_RECORD_PK, \n");                             // 90
        sql.append("  G_ITEM_MASTER.PROPRIETARY, \n");
        sql.append("  G_ITEM_MASTER.COUNTRY_CODE, \n");
        sql.append("  RI_RECORD.WHO_RESP, \n");
        sql.append("  RI_RECORD.DATE_SOURCE_INSP_DUE, \n");
        sql.append("  G_ITEM_MASTER.MODEL_NUMBER, \n");                         // 95
        sql.append("  RI_RECORD.DATE_APPROVED, \n");
        sql.append("  RI_RECORD.APPROVED_BY, \n");
        sql.append("  RI_RECORD.R_STATUS, \n");
        sql.append("  G_PROJECT.PROJECT_DESC, \n");
        sql.append("  RI_RECORD.PURCHASING_UOM, \n");                           //100
        sql.append("  RI_RECORD.BUSINESS_UNIT, \n");
        sql.append("  RI_RECORD.RECEIPT_NUM, \n");
        sql.append("  G_CUSTOMER.CUSTOMER_NAME \n");
        return ;
    }

    private ReceivingInspectionRecordDTO arrayToRIRecord ( Object item[], List<SelectDTO> selects, Date d) {
        ReceivingInspectionRecordDTO dto = new ReceivingInspectionRecordDTO();
        int i = 0;
        dto.setReceiverNum((String)item[i++]);                                              // 0
        dto.setRisn(((BigDecimal)item[i++]).longValue());
        dto.setInspOrigin((String)item[i++]);
        dto.setInspStatus((String)item[i++]);
        dto.setInspPriority((String)item[i++]);
        dto.setPartNumber((String)item[i++]);                                               // 5
        if (item[i] != null) {
            dto.setLotQty((BigDecimal)item[i]);
        }
        i++;
        dto.setPartCriticalityCode((String)item[i++]);
        dto.setPartFamily((String)item[i++]);
        dto.setSupplier((String)item[i++]);
        dto.setSiteCode((String)item[i++]);                                                 // 10
        dto.setSupplierPartNumber((String)item[i++]);
        dto.setManufacturer((String)item[i++]);
        dto.setMfgPartNumber((String)item[i++]);
        dto.setMfgCageCode((String)item[i++]);
        if (item[i] != null) {
            dto.setDueDate((Date)item[i]);                                                  // 15
        }
        i++;
        dto.setUnitOfMeasure((String)item[i++]);
        dto.setPoNumber((String)item[i++]);
        if (item[i] != null) {
            dto.setReleaseNum(((BigDecimal)item[i]).longValue());
        }
        i++;
        if (item[i] != null) {
            dto.setLineNumber(((BigDecimal)item[i]).longValue());
        }
        i++;
        if (item[i] != null) {
            dto.setPurchPrice((BigDecimal)item[i]);                                         // 20
        }
        i++;
        if (item[i] != null) {
            dto.setReceiptLine(((BigDecimal)item[i]).longValue());
        }
        i++;
        dto.setInspBy((String)item[i++]);
        if (item[i] != null) {
            dto.setDateInsp((Date)item[i]);
        }
        i++;
        if (item[i] != null) {
            dto.setQtyAccepted((BigDecimal)item[i]);
        }
        i++;
        if (item[i] != null) {
            dto.setQtyRejected((BigDecimal)item[i]);                                        // 25
        }
        i++;
        if (item[i] != null) {
            dto.setQtyMrb((BigDecimal)item[i]);
        }
        i++;
        if (item[i] != null) {
            dto.setQtyScrap((BigDecimal)item[i]);
        }
        i++;
        if (item[i] != null) {
            dto.setQtyDestroyed((BigDecimal)item[i]);
        }
        i++;
        dto.setFactoryCode((String)item[i++]);
        dto.setCountry((String)item[i++]);                                                  // 30
        dto.setCountryOfMelt((String)item[i++]);
        dto.setWorkOrder((String)item[i++]);
        if (item[i] != null) {
            dto.setStepOrder(((BigDecimal)item[i]).longValue());
        }
        i++;
        dto.setStepOrderDesc((String)item[i++]);
        dto.setLocation((String)item[i++]);                                                 // 35
        dto.setPartBuyer((String)item[i++]);
        dto.setWarehouse((String)item[i++]);
        if (item[i] != null) {
            dto.setDateCompleted((Date)item[i]);
        }
        i++;
        dto.setWdsProject((String)item[i++]);
        dto.setContract((String)item[i++]);                                                 // 40
        dto.setPartRevision((String)item[i++]);
        if (item[i] != null) {
            dto.setQtyOpen((BigDecimal)item[i]);
        }
        i++;
        dto.setInspRequired((String)item[i++]);
        if (item[i] != null) {
            dto.setDateRec((Date)item[i]);
        }
        i++;
        if (item[i] != null) {
            dto.setTimeSpent(((BigDecimal)item[i]).longValue());                             // 45
        }
        i++;
        dto.setCommRefNum((String)item[i++]);
        dto.setPartGroup((String)item[i++]);
        dto.setCurrentOperation((String)item[i++]);
        dto.setCurrentOperDesc((String)item[i++]);
        dto.setHostOrderNumber((String)item[i++]);                                          // 50
        dto.setIsSerialized((String)item[i++]);
        if (item[i] != null) {
            dto.setSrcDateInserted((Date)item[i]);
        }
        i++;
        dto.setIitype((String)item[i++]);
        dto.setStartedBy((String)item[i++]);
        dto.setWhoModified((String)item[i++]);                                              // 55
        dto.setAutoReceiver((String)item[i++]);
        dto.setProgramCode((String)item[i++]);
        dto.setReinspect((String)item[i++]);
        dto.setHasInspectorAttach((String)item[i++]);
        dto.setArdNumber((String)item[i++]);                                                // 60
        if (item[i] != null) {
            dto.setDateCreated((Date)item[i]);
        }
        i++;
        dto.setSalesOrderNumber((String)item[i++]);
        dto.setSalesOrderLineNumber((String)item[i++]);
        dto.setCustomerNumber((String)item[i++]);
        dto.setHostOrganization((String)item[i++]);                                         // 65
        if (item[i] != null) {
            dto.setSrcsn(((BigDecimal)item[i]).longValue());
        }
        i++;
        dto.setIsLotControlled((String)item[i++]);

        String useAsSkipLot = (String)item[i++];
        Long lotsSkipped = item[i] != null ? ((BigDecimal)item[i]).longValue() : null;
        i++;
        Long skipFrequency = item[i] != null ? ((BigDecimal)item[i]).longValue() : null;    // 70
        i++;
        Long qualLotsCompl = item[i] != null ? ((BigDecimal)item[i]).longValue() : null;
        i++;
        Long qualLotsReq = item[i] != null ? ((BigDecimal)item[i]).longValue() : null;
        i++;
        Date lastInspection = item[i] != null ? (Date)item[i] : null;
        i++;
        Long overrideDays = item[i] != null ? ((BigDecimal)item[i]).longValue() : null;
        i++;
        String forceFonNextR = (String)item[i++];                                           // 75
        String useAsFirstRcpt = (String)item[i++];
        Date firstDate = item[i] != null ? (Date)item[i] : null;
        i++;
        Long tSkipFreq = item[i] != null ? ((BigDecimal)item[i]).longValue() : null;
        i++;
        Long tQualLotsReq = item[i] != null ? ((BigDecimal)item[i]).longValue() : null;
        i++;
        String first = (String)item[i++];                                                   // 80
        String last = (String)item[i++];
        dto.setInspByName((StringUtils.isNotEmpty(first) ? first : "") + (StringUtils.isNotEmpty(first) ? " " : "") + (StringUtils.isNotEmpty(last) ? last : ""));
        dto.setPartDesc((String)item[i++]);
        dto.setPartIsOnHold((String)item[i++]);
        dto.setContractHeader((String)item[i++]);
        if (item[i] != null) {
            dto.setContractLineItem(((BigDecimal)item[i]).longValue());                     // 85
        }
        i++;
        dto.setPriorityRating((String)item[i++]);
        dto.setVname((String)item[i++]);
        if (item[i] != null) {
            dto.setShelfLifeExpire((Date)item[i]);
        }
        i++;
        dto.setSrCategory((String) item[i++]);
        Long riRecordPk = item[i] != null ? ((BigDecimal)item[i]).longValue() : null;       // 90
        i++;
        dto.setProprietary((String) item[i++]);
        dto.setCountryCode((String) item[i++]);
        dto.setWhoResp((String) item[i++]);
        dto.setDateSourceInspDue((Date) item[i++]);
        dto.setModelNumber((String)item[i++]);                                              // 95
        dto.setDateApproved((Date)item[i++]);
        dto.setApprovedBy((String)item[i++]);
        dto.setrStatus((String)item[i++]);
        dto.setWdsProjectDesc((String)item[i++]);
        dto.setPurchasingUom((String) item[i++]);                                           // 100
        dto.setBusinessUnit((String) item[i++]);
        dto.setReceiptNum((String) item[i++]);
        dto.setCustomerName((String) item[i++]);
        // additional fields
        List<CustomDataDTO> additionalFields = new ArrayList<>();
        for (SelectDTO s: selects) {
            CustomDataDTO data = new CustomDataDTO();
            data.setName(s.getSelectAs());
            data.setDisplayName(s.getDisplayKey());
            data.setCustomValue(dateUtils.convertDateTimeOfCustomDataSegmentToBuTime(data.getName(), item[i], dto.getBusinessUnit()));
            i++;
            additionalFields.add(data);
        }
        dto.setAdditionalFields(additionalFields);

        if(!isNull(item[i])){
            dto.setTotalCount(((Number) item[i]).longValue());
        }

        boolean skipQualified = false;
        LocalDateTime now = LocalDateTime.ofInstant(d.toInstant(), ZoneId.systemDefault());
        if(useAsSkipLot != null) {
            skipQualified = ((lotsSkipped == null && skipFrequency != null && skipFrequency.longValue() > 0)
                    || (lotsSkipped != null && skipFrequency != null && lotsSkipped.longValue() < skipFrequency.longValue())) && ((qualLotsCompl != null && qualLotsReq != null && qualLotsCompl.longValue() >= qualLotsReq.longValue())
                    || (qualLotsCompl == null && (qualLotsReq == null || qualLotsReq.longValue() == 0))) && ((lastInspection == null || overrideDays == null || now.minusDays(overrideDays).isBefore(LocalDateTime.ofInstant(lastInspection.toInstant(), ZoneId.systemDefault()))));
        }

        String skippable = "F";
        if("W".equals(dto.getInspStatus())) {
            // master data?
            if("T".equals(useAsSkipLot) && skipQualified) {
                skippable = "T";
            } else if(tSkipFreq != null || tQualLotsReq != null) {
                lotsSkipped = Long.valueOf(0);
                skipFrequency = tSkipFreq != null ? tSkipFreq : Long.valueOf(0);
                qualLotsCompl = Long.valueOf(0);
                qualLotsReq = tQualLotsReq != null ? tQualLotsReq : Long.valueOf(0);
            } else {
                lotsSkipped = Long.valueOf(0);
                skipFrequency = Long.valueOf(0);
                qualLotsCompl = Long.valueOf(0);
                qualLotsReq = Long.valueOf(0);
            }
        } else {
            lotsSkipped = Long.valueOf(0);
            skipFrequency = Long.valueOf(0);
            qualLotsCompl = Long.valueOf(0);
            qualLotsReq = Long.valueOf(0);
        }
        dto.setLotsSkipped(lotsSkipped);
        dto.setSkipFrequency(skipFrequency);
        dto.setQualLotsCompl(qualLotsCompl);
        dto.setQualLotsReq(qualLotsReq);
        dto.setSkippable(skippable);
        dto.setUseAsFirstRcpt(useAsFirstRcpt);
        dto.setFirstDate(firstDate);
        dto.setForceFOnNextR(forceFonNextR);
        dto.setRiRecordPk(riRecordPk);

        return dto;
    }

    @Transactional
    public List<ReceivingInspectionRecordDTO> queryRiList(List<String> buList, String customer, QueryOptionsDTO qOptions, String def1, String def2, String rStatus, int limit) throws Exception {
        List<ReceivingInspectionRecordDTO> results = new ArrayList<>();

        String defVal = def1 == null ? "N/A" : def1;
        String defRevVal = def2 == null ? "N/A" : def2;

        List<SelectDTO> selects = qOptions.getSelects();

        RiSetupResponseDTO riSetup = getRiSetup(buList.get(0));

        StringBuilder sql = new StringBuilder(6144);
        sql.append("SELECT DISTINCT RI_RECORD.RECEIVER_NUM, \n");               // 0
        sql.append("  RI_RECORD.RISN, \n");
        sql.append("  RI_RECORD.INSP_ORIGIN, \n");
        sql.append("  RI_RECORD.INSP_STATUS, \n");
        sql.append("  RI_RECORD.INSP_PRIORITY, \n");
        sql.append("  RI_RECORD.PART_NUMBER, \n");                              // 5
        sql.append("  RI_RECORD.LOT_QTY, \n");
        sql.append("  RI_RECORD.PART_CRITICALITY_CODE, \n");
        sql.append("  RI_RECORD.PART_FAMILY, \n");
        sql.append("  RI_RECORD.SUPPLIER, \n");
        sql.append("  RI_RECORD.SITE_CODE, \n");                                // 10
        sql.append("  RI_RECORD.SUPPLIER_PART_NUMBER, \n");
        sql.append("  RI_RECORD.MANUFACTURER, \n");
        sql.append("  RI_RECORD.MFG_PART_NUMBER, \n");
        sql.append("  RI_RECORD.MFG_CAGE_CODE, \n");
        sql.append("  RI_RECORD.DUE_DATE,\n");                                  // 15
        sql.append("  RI_RECORD.UNIT_OF_MEASURE, \n");
        sql.append("  RI_RECORD.PO_NUMBER, \n");
        sql.append("  RI_RECORD.RELEASE_NUM, \n");
        sql.append("  RI_RECORD.LINE_NUMBER, \n");
        sql.append("  RI_RECORD.PURCH_PRICE, \n");                              // 20
        sql.append("  RI_RECORD.RECEIPT_LINE, \n");
        sql.append("  RI_RECORD.INSP_BY, \n");
        sql.append("  RI_RECORD.DATE_INSP,\n");
        sql.append("  RI_RECORD.QTY_ACCEPTED,\n");
        sql.append("  RI_RECORD.QTY_REJECTED,\n");                              // 25
        sql.append("  RI_RECORD.QTY_MRB, \n");
        sql.append("  RI_RECORD.QTY_SCRAP, \n");
        sql.append("  RI_RECORD.QTY_DESTROYED, \n");
        sql.append("  RI_RECORD.FACTORY_CODE, \n");
        sql.append("  RI_RECORD.COUNTRY, \n");                                  // 30
        sql.append("  RI_RECORD.COUNTRY_OF_MELT, \n");
        sql.append("  RI_RECORD.WORK_ORDER, \n");
        sql.append("  RI_RECORD.STEP_ORDER, \n");
        sql.append("  RI_RECORD.STEP_ORDER_DESC, \n");
        sql.append("  RI_RECORD.LOCATION, \n");                                 // 35
        sql.append("  RI_RECORD.PART_BUYER, \n");
        sql.append("  RI_RECORD.WAREHOUSE, \n");
        sql.append("  RI_RECORD.DATE_COMPLETED, \n");
        sql.append("  RI_RECORD.WDS_PROJECT, \n");
        sql.append("  RI_RECORD.CONTRACT,\n");                                  // 40
        sql.append("  RI_RECORD.PART_REVISION,\n");
        sql.append("  RI_RECORD.QTY_OPEN, \n");
        sql.append("  RI_RECORD.INSP_REQUIRED, \n");
        sql.append("  RI_RECORD.DATE_REC, \n");
        sql.append("  RI_RECORD.TIME_SPENT, \n");                               // 45
        sql.append("  RI_RECORD.COMM_REF_NUM, \n");
        sql.append("  RI_RECORD.PART_GROUP, \n");
        sql.append("  RI_RECORD.CURRENT_OPERATION, \n");
        sql.append("  RI_RECORD.CURRENT_OPER_DESC, \n");
        sql.append("  RI_RECORD.HOST_ORDER_NUMBER, \n");                        // 50
        sql.append("  RI_RECORD.IS_SERIALIZED, \n");
        sql.append("  RI_RECORD.SRC_DATE_INSERTED,\n");
        sql.append("  RI_RECORD.IITYPE, \n");
        sql.append("  RI_RECORD.STARTED_BY, \n");
        sql.append("  RI_RECORD.WHO_MODIFIED, \n");                             // 55
        sql.append("  RI_RECORD.AUTO_RECEIVER, \n");
        sql.append("  RI_RECORD.PROGRAM_CODE, \n");
        sql.append("  RI_RECORD.REINSPECT, \n");
        sql.append("  RI_RECORD.HAS_INSPECTOR_ATTACH, \n");
        sql.append("  RI_RECORD.ARD_NUMBER, \n");                               // 60
        sql.append("  RI_RECORD.DATE_CREATED, \n");
        sql.append("  RI_RECORD.SALES_ORDER_NUMBER, \n");
        sql.append("  RI_RECORD.SALES_ORDER_LINE_NUMBER, \n");
        sql.append("  RI_RECORD.CUSTOMER_NUMBER, \n");
        sql.append("  RI_RECORD.HOST_ORGANIZATION, \n");                        // 65
        sql.append("  RI_RECORD.SRCSN, \n");
        sql.append("  RI_RECORD.IS_LOT_CONTROLLED, \n");
        sql.append("  RI_MASTER.USE_AS_SKIP_LOT, \n");
        sql.append("  RI_MASTER.LOTS_SKIPPED, \n");
        sql.append("  RI_MASTER.SKIP_FREQUENCY, \n");                           // 70
        sql.append("  RI_MASTER.QUAL_LOTS_COMPL, \n");
        sql.append("  RI_MASTER.QUAL_LOTS_REQ, \n");
        sql.append("  RI_MASTER.LAST_INSPECTION, \n");
        sql.append("  RI_MASTER.OVERRIDE_DAYS, \n");
        sql.append("  RI_MASTER.FORCE_F_ON_NEXT_R, \n");                        // 75
        sql.append("  RI_MASTER.USE_AS_FIRST_RCPT, \n");
        sql.append("  RI_MASTER.FIRST_DATE, \n");
        sql.append("  RI_SKIP_LOT_TMPL.SKIP_FREQUENCY AS T_SKIP_FREQ, \n");
        sql.append("  RI_SKIP_LOT_TMPL.QUAL_LOTS_REQ AS T_QUAL_LOTS_REQ, \n");
        sql.append("  AC_IDS.FIRSTNAME, \n");                                   // 80
        sql.append("  AC_IDS.LASTNAME, \n");
        sql.append("  G_ITEM_MASTER.PART_DESC, \n");
        sql.append("  G_ITEM_MASTER.PART_IS_ON_HOLD, \n");
        sql.append("  RI_PO_LINE_ITEM.CONTRACT_HEADER, \n");
        sql.append("  RI_PO_LINE_ITEM.CONTRACT_LINE_ITEM, \n");                 // 85
        sql.append("  RI_PO_LINE_ITEM.PRIORITY_RATING, \n");
        sql.append("  G_VENDOR.V_NAME, \n");
        sql.append("  RI_RECORD.SHELF_LIFE_EXPIRE, \n");
        sql.append("  G_VENDOR.SR_CATEGORY, \n");
        sql.append("  RI_RECORD.RI_RECORD_PK, \n");                             // 90
        sql.append("  G_ITEM_MASTER.PROPRIETARY, \n");
        sql.append("  G_ITEM_MASTER.COUNTRY_CODE, \n");
        sql.append("  RI_RECORD.WHO_RESP, \n");
        sql.append("  RI_RECORD.DATE_SOURCE_INSP_DUE, \n");
        sql.append("  G_ITEM_MASTER.MODEL_NUMBER, \n");                         // 95
        sql.append("  RI_RECORD.DATE_APPROVED, \n");
        sql.append("  RI_RECORD.APPROVED_BY, \n");
        sql.append("  RI_RECORD.R_STATUS, \n");
        sql.append("  G_PROJECT.PROJECT_DESC, \n");
        sql.append("  RI_RECORD.PURCHASING_UOM, \n");                           //100
        sql.append("  RI_RECORD.BUSINESS_UNIT, \n");
        sql.append("  RI_RECORD.RECEIPT_NUM, \n");
        sql.append("  G_CUSTOMER.CUSTOMER_NAME \n");
        // handle selection additions here
        for(SelectDTO s : selects) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");

        sql.append("FROM RI_RECORD \n");
        sql.append("LEFT JOIN G_ITEM_MASTER ON G_ITEM_MASTER.PART_NUMBER = RI_RECORD.PART_NUMBER AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :buList ) \n");
        sql.append("LEFT JOIN AC_IDS ON AC_IDS.LOGINID = RI_RECORD.INSP_BY \n");
        sql.append("LEFT JOIN RI_PO_LINE_ITEM ON RI_PO_LINE_ITEM.PO_NUMBER = RI_RECORD.PO_NUMBER \n");
        sql.append("    AND RI_PO_LINE_ITEM.PO_LINE = RI_RECORD.LINE_NUMBER \n");
        sql.append("    AND RI_PO_LINE_ITEM.RELEASE_NUM = RI_RECORD.RELEASE_NUM \n");
        sql.append("    AND RI_PO_LINE_ITEM.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN G_VENDOR ON G_VENDOR.V_NUMBER = RI_RECORD.SUPPLIER AND G_VENDOR.BUSINESS_UNIT IN ( :buList ) \n");
        sql.append("LEFT JOIN RI_MASTER ON (RI_MASTER.PART_NUMBER = RI_RECORD.PART_NUMBER) \n");
        sql.append("    AND (RI_MASTER.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT) \n");
        sql.append("    AND (RI_MASTER.R_STATUS = 'A') \n");
        if(riSetup.getRiSetup().getIgnorePartRev().equals("T")){
            sql.append("    AND ( (RI_MASTER.PART_REVISION = '").append(defRevVal).append("')) \n");
        } else{
            sql.append("    AND ( (RI_MASTER.PART_REVISION = RI_RECORD.PART_REVISION) ) \n");
        }
        sql.append("    AND ( (RI_MASTER.MANUFACTURER = RI_RECORD.MANUFACTURER) \n");
        sql.append("      OR (RI_RECORD.MANUFACTURER IS NULL AND RI_MASTER.MANUFACTURER = '").append(defVal).append("')) \n");
        sql.append("    AND ( (RI_MASTER.SUPPLIER = RI_RECORD.SUPPLIER)\n");
        sql.append("      OR ( (RI_RECORD.SUPPLIER IS NULL) AND (RI_MASTER.SUPPLIER = '").append(defVal).append("'))) \n");
        sql.append("    AND (   (RI_MASTER.SITE_CODE = RI_RECORD.SITE_CODE) \n");
        sql.append("      OR ( (RI_RECORD.SITE_CODE IS NULL) AND (RI_MASTER.SITE_CODE = '").append(defVal).append("'))) \n");
        sql.append("    AND ( RI_MASTER.USE_AS_SKIP_LOT = 'T' ) \n");
        sql.append("LEFT JOIN RI_SKIP_LOT_TMPL ON (RI_SKIP_LOT_TMPL.PART_GROUP = RI_RECORD.PART_GROUP) \n");
        sql.append("    AND (RI_SKIP_LOT_TMPL.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT OR RI_SKIP_LOT_TMPL.BUSINESS_UNIT = 'NULL') \n");
        sql.append("    AND (RI_SKIP_LOT_TMPL.R_STATUS = 'A') \n");
        sql.append("    AND (RI_SKIP_LOT_TMPL.SKIP_FREQUENCY > 0) \n");
        sql.append("LEFT JOIN G_PROJECT ON G_PROJECT.PROJECT = RI_RECORD.WDS_PROJECT AND G_PROJECT.BUSINESS_UNIT IN ( :buList ) \n" );
        sql.append("LEFT JOIN G_CUSTOMER ON (G_CUSTOMER.CUSTOMER_NUMBER = RI_RECORD.CUSTOMER_NUMBER) \n");
        sql.append("    AND (G_CUSTOMER.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT) \n");

        for(String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append("\n");
        }

        if(!isNullorEmpty(rStatus) && "I".equals(rStatus)) {
            sql.append("WHERE RI_RECORD.R_STATUS = 'I' \n");
        } else {
            sql.append("WHERE RI_RECORD.R_STATUS = 'A' \n");
        }
        sql.append("  AND RI_RECORD.BUSINESS_UNIT = :busUnit \n");
        if(!isNull(customer) && !customer.isEmpty()) {
            sql.append("    AND (RI_RECORD.CUSTOMER_NUMBER = :customer) \n");
        }
        //37429/37789 - Find out if query criterias has RECEIVER number
        boolean hasReceiver = false;
        for(String crit : qOptions.getCriteria()) {
            if(crit.contains("RI_RECORD.RECEIVER_NUM =")) {
                sql.append("AND \n");
                hasReceiver = true;
                break;
            }
        }

        for(String crit : qOptions.getCriteria()) {
            if(hasReceiver) {
                //37429/37789 - If querying by receiver number then ignore all other criteria except Project Control criteria
                if(crit.contains("RI_RECORD.RECEIVER_NUM =") || crit.contains("RI_RECORD.WDS_PROJECT IN") ) {
                    crit = crit.replace("AND RI_RECORD.RECEIVER_NUM =", "RI_RECORD.RECEIVER_NUM =");
                    crit = crit.replace("OR RI_RECORD.RECEIVER_NUM =", "RI_RECORD.RECEIVER_NUM =");
                    sql.append(crit);
                    sql.append("\n");
                }
            } else {
                sql.append(crit);
                sql.append("\n");
            }
        }

        sql.append(" ORDER BY RI_RECORD.RI_RECORD_PK \n");

        logger.debug("queryRiList: " + sql.toString());

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        if(limit > 0L) {
            query.setMaxResults(limit);
        }

        query.setParameter("busUnit", buList.get(0));
        query.setParameterList("buList", buList);
        if(!isNull(customer) && !customer.isEmpty()) {
            query.setParameter("customer", customer);
        }

        Map<String, List> vars = qOptions.getLists();
        for(String key : vars.keySet()) {
            query.setParameterList(key, vars.get(key));
        }
        Map<String, Date> dates = qOptions.getDates();
        for(String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }

        List<Object[]> queryResponse = query.list();
        Date d = dateUtils.getCurrentUTCDate();
        for(Object[] item : queryResponse) {
            ReceivingInspectionRecordDTO dto = new ReceivingInspectionRecordDTO();
            int i = 0;
            dto.setReceiverNum((String)item[i++]);                                              // 0
            dto.setRisn(((BigDecimal)item[i++]).longValue());
            dto.setInspOrigin((String)item[i++]);
            dto.setInspStatus((String)item[i++]);
            dto.setInspPriority((String)item[i++]);
            dto.setPartNumber((String)item[i++]);                                               // 5
            if (item[i] != null) {
                dto.setLotQty((BigDecimal)item[i]);
            }
            i++;
            dto.setPartCriticalityCode((String)item[i++]);
            dto.setPartFamily((String)item[i++]);
            dto.setSupplier((String)item[i++]);
            dto.setSiteCode((String)item[i++]);                                                 // 10
            dto.setSupplierPartNumber((String)item[i++]);
            dto.setManufacturer((String)item[i++]);
            dto.setMfgPartNumber((String)item[i++]);
            dto.setMfgCageCode((String)item[i++]);
            if (item[i] != null) {
                dto.setDueDate((Date)item[i]);                                                  // 15
            }
            i++;
            dto.setUnitOfMeasure((String)item[i++]);
            dto.setPoNumber((String)item[i++]);
            if (item[i] != null) {
                dto.setReleaseNum(((BigDecimal)item[i]).longValue());
            }
            i++;
            if (item[i] != null) {
                dto.setLineNumber(((BigDecimal)item[i]).longValue());
            }
            i++;
            if (item[i] != null) {
                dto.setPurchPrice((BigDecimal)item[i]);                                         // 20
            }
            i++;
            if (item[i] != null) {
                dto.setReceiptLine(((BigDecimal)item[i]).longValue());
            }
            i++;
            dto.setInspBy((String)item[i++]);
            if (item[i] != null) {
                dto.setDateInsp((Date)item[i]);
            }
            i++;
            if (item[i] != null) {
                dto.setQtyAccepted((BigDecimal)item[i]);
            }
            i++;
            if (item[i] != null) {
                dto.setQtyRejected((BigDecimal)item[i]);                                        // 25
            }
            i++;
            if (item[i] != null) {
                dto.setQtyMrb((BigDecimal)item[i]);
            }
            i++;
            if (item[i] != null) {
                dto.setQtyScrap((BigDecimal)item[i]);
            }
            i++;
            if (item[i] != null) {
                dto.setQtyDestroyed((BigDecimal)item[i]);
            }
            i++;
            dto.setFactoryCode((String)item[i++]);
            dto.setCountry((String)item[i++]);                                                  // 30
            dto.setCountryOfMelt((String)item[i++]);
            dto.setWorkOrder((String)item[i++]);
            if (item[i] != null) {
                dto.setStepOrder(((BigDecimal)item[i]).longValue());
            }
            i++;
            dto.setStepOrderDesc((String)item[i++]);
            dto.setLocation((String)item[i++]);                                                 // 35
            dto.setPartBuyer((String)item[i++]);
            dto.setWarehouse((String)item[i++]);
            if (item[i] != null) {
                dto.setDateCompleted((Date)item[i]);
            }
            i++;
            dto.setWdsProject((String)item[i++]);
            dto.setContract((String)item[i++]);                                                 // 40
            dto.setPartRevision((String)item[i++]);
            if (item[i] != null) {
                dto.setQtyOpen((BigDecimal)item[i]);
            }
            i++;
            dto.setInspRequired((String)item[i++]);
            if (item[i] != null) {
                dto.setDateRec((Date)item[i]);
            }
            i++;
            if (item[i] != null) {
                dto.setTimeSpent(((BigDecimal)item[i]).longValue());                             // 45
            }
            i++;
            dto.setCommRefNum((String)item[i++]);
            dto.setPartGroup((String)item[i++]);
            dto.setCurrentOperation((String)item[i++]);
            dto.setCurrentOperDesc((String)item[i++]);
            dto.setHostOrderNumber((String)item[i++]);                                          // 50
            dto.setIsSerialized((String)item[i++]);
            if (item[i] != null) {
                dto.setSrcDateInserted((Date)item[i]);
            }
            i++;
            dto.setIitype((String)item[i++]);
            dto.setStartedBy((String)item[i++]);
            dto.setWhoModified((String)item[i++]);                                              // 55
            dto.setAutoReceiver((String)item[i++]);
            dto.setProgramCode((String)item[i++]);
            dto.setReinspect((String)item[i++]);
            dto.setHasInspectorAttach((String)item[i++]);
            dto.setArdNumber((String)item[i++]);                                                // 60
            if (item[i] != null) {
                dto.setDateCreated((Date)item[i]);
            }
            i++;
            dto.setSalesOrderNumber((String)item[i++]);
            dto.setSalesOrderLineNumber((String)item[i++]);
            dto.setCustomerNumber((String)item[i++]);
            dto.setHostOrganization((String)item[i++]);                                         // 65
            if (item[i] != null) {
                dto.setSrcsn(((BigDecimal)item[i]).longValue());
            }
            i++;
            dto.setIsLotControlled((String)item[i++]);

            String useAsSkipLot = (String)item[i++];
            Long lotsSkipped = item[i] != null ? ((BigDecimal)item[i]).longValue() : null;
            i++;
            Long skipFrequency = item[i] != null ? ((BigDecimal)item[i]).longValue() : null;    // 70
            i++;
            Long qualLotsCompl = item[i] != null ? ((BigDecimal)item[i]).longValue() : null;
            i++;
            Long qualLotsReq = item[i] != null ? ((BigDecimal)item[i]).longValue() : null;
            i++;
            Date lastInspection = item[i] != null ? (Date)item[i] : null;
            i++;
            Long overrideDays = item[i] != null ? ((BigDecimal)item[i]).longValue() : null;
            i++;
            String forceFonNextR = (String)item[i++];                                           // 75
            String useAsFirstRcpt = (String)item[i++];
            Date firstDate = item[i] != null ? (Date)item[i] : null;
            i++;
            Long tSkipFreq = item[i] != null ? ((BigDecimal)item[i]).longValue() : null;
            i++;
            Long tQualLotsReq = item[i] != null ? ((BigDecimal)item[i]).longValue() : null;
            i++;
            String first = (String)item[i++];                                                   // 80
            String last = (String)item[i++];
            dto.setInspByName((StringUtils.isNotEmpty(first) ? first : "") + (StringUtils.isNotEmpty(first) ? " " : "") + (StringUtils.isNotEmpty(last) ? last : ""));
            dto.setPartDesc((String)item[i++]);
            dto.setPartIsOnHold((String)item[i++]);
            dto.setContractHeader((String)item[i++]);
            if (item[i] != null) {
                dto.setContractLineItem(((BigDecimal)item[i]).longValue());                     // 85
            }
            i++;
            dto.setPriorityRating((String)item[i++]);
            dto.setVname((String)item[i++]);
            if (item[i] != null) {
                dto.setShelfLifeExpire((Date)item[i]);
            }
            i++;
            dto.setSrCategory((String) item[i++]);
            Long riRecordPk = item[i] != null ? ((BigDecimal)item[i]).longValue() : null;       // 90
            i++;
            dto.setProprietary((String) item[i++]);
            dto.setCountryCode((String) item[i++]);
            dto.setWhoResp((String) item[i++]);
            dto.setDateSourceInspDue((Date) item[i++]);
            dto.setModelNumber((String)item[i++]);                                              // 95
            dto.setDateApproved((Date)item[i++]);
            dto.setApprovedBy((String)item[i++]);
            dto.setrStatus((String)item[i++]);
            dto.setWdsProjectDesc((String)item[i++]);
            dto.setPurchasingUom((String) item[i++]);                                           // 100
            dto.setBusinessUnit((String) item[i++]);
            dto.setReceiptNum((String) item[i++]);
            dto.setCustomerName((String) item[i++]);
            // additional fields
            List<CustomDataDTO> additionalFields = new ArrayList<>();
            for (SelectDTO s: selects) {
                CustomDataDTO data = new CustomDataDTO();
                data.setName(s.getSelectAs());
                data.setDisplayName(s.getDisplayKey());
                data.setCustomValue(dateUtils.convertDateTimeOfCustomDataSegmentToBuTime(data.getName(), item[i], dto.getBusinessUnit()));
                i++;
                additionalFields.add(data);
            }
            dto.setAdditionalFields(additionalFields);
            boolean skipQualified = false;
            LocalDateTime now = LocalDateTime.ofInstant(d.toInstant(), ZoneId.systemDefault());
            if(useAsSkipLot != null) {
                skipQualified = ((lotsSkipped == null && skipFrequency != null && skipFrequency.longValue() > 0)
                        || (lotsSkipped != null && skipFrequency != null && lotsSkipped.longValue() < skipFrequency.longValue())) && ((qualLotsCompl != null && qualLotsReq != null && qualLotsCompl.longValue() >= qualLotsReq.longValue())
                        || (qualLotsCompl == null && (qualLotsReq == null || qualLotsReq.longValue() == 0))) && ((lastInspection == null || overrideDays == null || now.minusDays(overrideDays).isBefore(LocalDateTime.ofInstant(lastInspection.toInstant(), ZoneId.systemDefault()))));
            }

            String skippable = "F";
            if("W".equals(dto.getInspStatus())) {
                // master data?
                if("T".equals(useAsSkipLot) && skipQualified) {
                    skippable = "T";
                } else if(tSkipFreq != null || tQualLotsReq != null) {
                    lotsSkipped = Long.valueOf(0);
                    skipFrequency = tSkipFreq != null ? tSkipFreq : Long.valueOf(0);
                    qualLotsCompl = Long.valueOf(0);
                    qualLotsReq = tQualLotsReq != null ? tQualLotsReq : Long.valueOf(0);
                } else {
                    lotsSkipped = Long.valueOf(0);
                    skipFrequency = Long.valueOf(0);
                    qualLotsCompl = Long.valueOf(0);
                    qualLotsReq = Long.valueOf(0);
                }
            } else {
                lotsSkipped = Long.valueOf(0);
                skipFrequency = Long.valueOf(0);
                qualLotsCompl = Long.valueOf(0);
                qualLotsReq = Long.valueOf(0);
            }
            dto.setLotsSkipped(lotsSkipped);
            dto.setSkipFrequency(skipFrequency);
            dto.setQualLotsCompl(qualLotsCompl);
            dto.setQualLotsReq(qualLotsReq);
            dto.setSkippable(skippable);
            dto.setUseAsFirstRcpt(useAsFirstRcpt);
            dto.setFirstDate(firstDate);
            dto.setForceFOnNextR(forceFonNextR);
            dto.setRiRecordPk(riRecordPk);
            results.add(dto);
        }

        return results;
    }



    @Transactional
    public List<PoLineClauseCodeRelationDTO> getPoLineClauseCodes(List<String> buList, String poNumber, Long poLine, Long releaseNum) {
        Session session = sessionFactory.getCurrentSession();
        return getPoLineClauseCodes(session, buList, poNumber, poLine, releaseNum);
    }

    public List<PoLineClauseCodeRelationDTO> getPoLineClauseCodesForRiInitiation(Session session, List<String> buList, String poNumber, Long poLine, Long releaseNum) {
        List<PoLineClauseCodeRelationDTO> list = getHeaderPoLineClauseCodes(session, buList, poNumber);
        list.addAll(getPoLineClauseCodes(session, buList, poNumber, poLine, releaseNum));
        return list;
    }

    public List<PoLineClauseCodeRelationDTO> getHeaderPoLineClauseCodes(Session session, List<String> buList, String poNumber) {
        return getPoLineClauseCodes(session, buList, poNumber, 0L, null);
    }

    public List<PoLineClauseCodeRelationDTO> getPoLineClauseCodes(Session session, List<String> buList, String poNumber, Long poLine, Long releaseNum) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT POLC.PO_NUMBER, \n");
        sql.append("  POLC.PO_LINE, \n");
        sql.append("  POLC.RELEASE_NUM, \n");
        sql.append("  POLC.SHIPMENT_NUM, \n");
        sql.append("  POLC.CLAUSE_CODE, \n");
        sql.append("  POLC.BUSINESS_UNIT, \n");
        sql.append("  POLC.ORIG_BUSINESS_UNIT, \n");
        sql.append("  GCC.CLAUSE_DESC, ");
        sql.append("  GCC.CLAUSE_MTSN, ");
        sql.append("  GCC.ATTACHMENT_GRP ");
        sql.append("FROM RI_PO_LINE_ITEM_CLAUSE POLC \n");
        sql.append("INNER JOIN G_CLAUSE_CODE GCC ON GCC.CLAUSE_CODE = POLC.CLAUSE_CODE \n");
        sql.append("   AND GCC.BUSINESS_UNIT = POLC.ORIG_BUSINESS_UNIT \n");
        sql.append("WHERE POLC.BUSINESS_UNIT IN (:buList) ");
        sql.append(" AND POLC.PO_NUMBER = :poNumber ");
        sql.append(" AND POLC.PO_LINE = :poLine ");
        if(releaseNum != null) {
            sql.append(" AND POLC.RELEASE_NUM = :releaseNum ");
        }

        sql.append("ORDER BY CLAUSE_CODE ");
        logger.debug(sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("buList", buList);
        query.setParameter("poNumber", poNumber);
        query.setParameter("poLine", poLine);
        if(releaseNum != null) {
            query.setParameter("releaseNum", releaseNum);
        }

        List<Object[]> queryResponse = query.list();

        List<PoLineClauseCodeRelationDTO> result = new ArrayList<>();

        for(Object[] item : queryResponse) {
            PoLineClauseCodeRelationDTO dto = new PoLineClauseCodeRelationDTO();

            dto.setPoNumber((String)item[0]);
            dto.setPoLine(((BigDecimal)item[1]).longValue());
            dto.setReleaseNum(((BigDecimal)item[2]).longValue());
            dto.setShipmentNum(((BigDecimal)item[3]).longValue());
            dto.setClauseCode((String)item[4]);
            dto.setBusinessUnit((String)item[5]);
            dto.setOrigBusinessUnit((String)item[6]);
            dto.setClauseDesc((String)item[7]);
            if(item[8] != null) {
                dto.setClauseMtsn(((BigDecimal)item[8]).longValue());
            }
            dto.setAttachmentGrp(((BigDecimal)item[9]).longValue());

            result.add(dto);
        }

        return result;
    }

    @Transactional
    public RiSampLevel getRiSampLevel(Long masterPk, String planCode, String busUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getRiSampLevel(session, masterPk, planCode, busUnit);
    }

    public RiSampLevel getRiSampLevel(Session session, Long masterPk, String planCode, String busUnit) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", busUnit, "riSampLevelId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "planCode", planCode, "riSampLevelId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "riMasterPk", masterPk, "riSampLevelId"));

        RiSampLevel response = querySingle(session, RiSampLevel.class, conditions);
        return response;
    }

    @Transactional
    public List<RiTransactDTO> getOldRiTransactList(String receiverNum, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        return getOldRiTransactList(session, receiverNum, buList);
    }

    public List<RiTransactDTO> getOldRiTransactList(Session session, String receiverNum, List<String> buList) {
        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT RI_TRANSACT.RECEIVER_NUM, \n");
        sql.append("RI_TRANSACT.PART_NUMBER, \n");
        sql.append("RI_TRANSACT.BEGINNING_SN, \n");
        sql.append("RI_TRANSACT.ENDING_SN, \n");
        sql.append("RI_TRANSACT.ACTION, \n");
        sql.append("RI_TRANSACT.R_STATUS, \n");  // 5
        sql.append("RI_TRANSACT.WHO_RESP, \n");
        sql.append("RI_TRANSACT.QTY_SN, \n");
        sql.append("RI_TRANSACT.RI_NCSN, \n");
        sql.append("RI_TRANSACT.DATE_TRANSACT, \n");
        sql.append("RI_TRANSACT.RI_TRANSACT_SN, \n");  // 10
        sql.append("RI_TRANSACT.BUSINESS_UNIT, \n");
        sql.append("RI_TRANSACT.SUPPLIER_SN, \n");
        sql.append("RI_TRANSACT.USED_IN_RECEIPT, \n");
        sql.append("RI_TRANSACT.UID_CONFIRMED, \n");
        sql.append("RI_TRANSACT.DATE_CONFIRMED, \n");  // 15
        sql.append("RI_TRANSACT.WHO_CONFIRMED, \n");
        sql.append("RI_TRANSACT.STORED_UID, \n");
        sql.append("RI_TRANSACT.DATE_CODE, \n");
        sql.append("RI_TRANSACT.LOT_CODE, \n");
        sql.append("RI_TRANSACT.HEAT_CODE, \n");  // 20
        sql.append("RI_TRANSACT.TRACE_CODE, \n");
        sql.append("RI_TRANSACT.RAW_UID, \n");
        sql.append("RI_TRANSACT.CONCATENATED_UID, \n");
        sql.append("RI_TRANSACT.HOST_SERIAL_LOT_SUB_KEY, \n");
        sql.append("RI_TRANSACT.HOST_TRANS_QTY, \n");  // 25
        sql.append("RI_TRANSACT.REVISION, \n");
        sql.append("RI_TRANSACT.MOD_LINK_TRANSACT_SN, \n");
        sql.append("RI_TRANSACT.SITE_CODE, \n");
        sql.append("RI_TRANSACT.ARD_NUMBER, \n");
        sql.append("RI_TRANSACT.MANUFACTURER, \n");  // 30
        sql.append("RI_TRANSACT.SYSTEM_LOT, \n");
        sql.append("RI_TRANSACT.HOST_ORDER_NUMBER, \n");
        sql.append("RI_TRANSACT.RI_TRANSACT_PK, \n");
        sql.append("RI_TRANSACT.SHELF_LIFE_EXPIRE, \n");
        if(!isNull(buList)) {
            sql.append("G_MANUFACTURER.MANUFACTURER_DESC, \n");  // 35
        } else {
            sql.append("NULL, \n");  // 35
        }
        sql.append("(SELECT\n");
        sql.append("    CASE\n");
        sql.append("      WHEN COUNT (*) = 0\n");
        sql.append("      THEN 'F'\n");
        sql.append("      ELSE 'T'\n");
        sql.append("    END\n");
        sql.append("  FROM SN_UPPER_LEVEL\n");
        sql.append("  WHERE (UL_PART_NUMBER = RI_TRANSACT.PART_NUMBER)\n");
        sql.append("  AND ((RI_TRANSACT.BEGINNING_SN is null AND (UL_SERIAL_NUMBER is null or UL_SERIAL_NUMBER = '')) OR UL_SERIAL_NUMBER = RI_TRANSACT.BEGINNING_SN)\n");
        sql.append("  AND ((RI_TRANSACT.DATE_CODE is null AND (UL_DATE_CODE is null or UL_DATE_CODE = '')) OR UL_DATE_CODE = RI_TRANSACT.DATE_CODE)\n");
        sql.append("  AND ((RI_TRANSACT.LOT_CODE is null AND (UL_LOT_CODE is null or UL_LOT_CODE = '')) OR UL_LOT_CODE = RI_TRANSACT.LOT_CODE)\n");
        sql.append("  AND ((RI_TRANSACT.HEAT_CODE is null AND (UL_HEAT_CODE is null or UL_HEAT_CODE = '')) OR UL_HEAT_CODE = RI_TRANSACT.HEAT_CODE)\n");
        sql.append("  AND ((RI_TRANSACT.TRACE_CODE is null AND (UL_TRACE_CODE is null or UL_TRACE_CODE = '')) OR UL_TRACE_CODE = RI_TRANSACT.TRACE_CODE)\n");
        if(!isNullorEmpty(receiverNum)) {
            sql.append(" AND (RI_TRANSACT.RECEIVER_NUM = UL_RECEIVER_NUMBER) \n");
        }
        sql.append("  AND (BUSINESS_UNIT    = RI_TRANSACT.BUSINESS_UNIT)\n");
        sql.append("  AND (R_STATUS         = 'A')\n");
        sql.append(") AS CONFIG_CREATED,\n");
        sql.append("RI_TRANSACT.INVENTORY_ITEM_NUMBER,\n");
        sql.append("RI_TRANSACT.CUSTOM1,\n");   //38
        sql.append("RI_TRANSACT.CUSTOM2,\n");
        sql.append("RI_TRANSACT.CUSTOM3\n");
        sql.append("FROM RI_TRANSACT \n");
        if(!isNull(buList)) {
            sql.append("LEFT JOIN G_MANUFACTURER ON G_MANUFACTURER.MANUFACTURER = RI_TRANSACT.MANUFACTURER AND G_MANUFACTURER.BUSINESS_UNIT IN ( :buList ) \n");
        }
        sql.append("WHERE 1 = 1 \n");
        if(!isNull(buList)) {
            sql.append("  AND RI_TRANSACT.BUSINESS_UNIT = :businessUnit \n");
        }
        if(!isNullorEmpty(receiverNum)) {
            sql.append("  AND RI_TRANSACT.RECEIVER_NUM = :receiveNum \n");
        }
        sql.append("ORDER BY BEGINNING_SN ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        if(!isNull(buList)) {
            query.setParameterList("buList", buList);
        }
        if(!isNullorEmpty(receiverNum)) {
            query.setParameter("receiveNum", receiverNum);
        }
        if(!isNull(buList)) {
            query.setParameter("businessUnit", buList.get(0));
        }

        List<Object[]> queryResponse = query.list();

        List<RiTransactDTO> result = new ArrayList<>();

        for(Object[] item : queryResponse) {
            RiTransactDTO dto = new RiTransactDTO();

            dto.setReceiverNum((String)item[0]);
            dto.setPartNumber((String)item[1]);
            dto.setBeginningSn((String)item[2]);
            dto.setEndingSn((String)item[3]);
            dto.setAction((String)item[4]);
            dto.setRStatus((String)item[5]);
            dto.setWhoResp((String)item[6]);
            if(item[7] != null) {
                dto.setQtySn((BigDecimal)item[7]);
            }
            if(item[8] != null) {
                dto.setRiNcsn(((BigDecimal)item[8]).longValue());
            }
            if(item[9] != null) {
                dto.setDateTransact((Date)item[9]);
            }
            if(item[10] != null) {
                dto.setRiTransactSn(((BigDecimal)item[10]).longValue());
            }
            dto.setBusinessUnit((String)item[11]);
            dto.setSupplierSn((String)item[12]);
            dto.setUsedInReceipt((String)item[13]);
            dto.setUidConfirmed((String)item[14]);
            if(item[15] != null) {
                dto.setDateConfirmed((Date)item[15]);
            }
            dto.setWhoConfirmed((String)item[16]);
            dto.setStoredUid((String)item[17]);
            dto.setDateCode((String)item[18]);
            dto.setLotCode((String)item[19]);
            dto.setHeatCode((String)item[20]);
            dto.setTraceCode((String)item[21]);
            dto.setRawUid((String)item[22]);
            dto.setConcatenatedUid((String)item[23]);
            if(item[24] != null) {
                dto.setHostSerialLotSubKey(((BigDecimal)item[24]).longValue());
            }
            if(item[25] != null) {
                dto.setHostTransQty((BigDecimal)item[25]);
            }
            if(item[26] != null) {
                dto.setRevision(((BigDecimal)item[26]).longValue());
            }
            if(item[27] != null) {
                dto.setModLinkTransactSn(((BigDecimal)item[27]).longValue());
            }
            dto.setSiteCode((String)item[28]);
            dto.setArdNumber((String)item[29]);
            dto.setManufacturer((String)item[30]);
            dto.setSystemLot((String)item[31]);
            dto.setHostOrderNumber((String)item[32]);
            if(item[33] != null) {
                dto.setRiTransactPk(((BigDecimal)item[33]).longValue());
            }
            if(item[34] != null) {
                dto.setShelfLifeExpire((Date)item[34]);
            }
            dto.setManufacturerDesc((String)item[35]);
            dto.setConfigCreated(!isNull(item[36]) ? item[36].toString() : null);
            dto.setInventoryItemNumber((String) item[37]);
            dto.setCustom1((String) item[38]);
            dto.setCustom2((String) item[39]);
            dto.setCustom3((String) item[40]);
            result.add(dto);
        }

        return result;
    }

    public CteQueryResponseDTO getRiListAfterFilteringExportUnrestrictedCTE(String lockString, String riListResultCte,
                                                                            String itemMasterInfoCte, String exportControlActiveCte, String securityGroupCte, String countryCodesByLoginIdCte, String exportLicenseCte) {
        StringBuilder sql = new StringBuilder(2048);
        String cteName = "RiListAfterFilteringExportUnrestrictedCte";
        sql.append(" " + cteName + " AS ( \n");
        sql.append("    SELECT riRecord.* \n");
        sql.append("    FROM " + riListResultCte + " riRecord " + lockString + "\n");
        sql.append("    LEFT JOIN " + itemMasterInfoCte + " IMI " + lockString + " ON (riRecord.PART_NUMBER = IMI.PART_NUMBER) \n");
        sql.append("    CROSS APPLY " + exportControlActiveCte + " ECA " + lockString + " \n");
        sql.append("    WHERE  1 = 1 \n");
        // apply export control and proprietary logic
        sql.append(" AND " + exportLicenseDAO.filterExportUnrestrictedQueryString(lockString, "IMI",
                exportControlActiveCte, securityGroupCte, countryCodesByLoginIdCte, exportLicenseCte));
        return new CteQueryResponseDTO(sql.toString(), cteName);
    }

    @Transactional
    public List<RiTransactDTO> getRiTransactList(String receiverNum, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        return getRiTransactList(session, receiverNum, buList);
    }

    public List<RiTransactDTO> getRiTransactList(Session session, String receiverNum, List<String> buList) {
        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT RI_TRANSACT.RECEIVER_NUM, \n");
        sql.append("RI_TRANSACT.PART_NUMBER, \n");
        sql.append("RI_TRANSACT.BEGINNING_SN, \n");
        sql.append("RI_TRANSACT.ENDING_SN, \n");
        sql.append("RI_TRANSACT.ACTION, \n");
        sql.append("RI_TRANSACT.R_STATUS, \n");  // 5
        sql.append("RI_TRANSACT.WHO_RESP, \n");
        sql.append("RI_TRANSACT.QTY_SN, \n");
        sql.append("RI_TRANSACT.RI_NCSN, \n");
        sql.append("RI_TRANSACT.DATE_TRANSACT, \n");
        sql.append("RI_TRANSACT.RI_TRANSACT_SN, \n");  // 10
        sql.append("RI_TRANSACT.BUSINESS_UNIT, \n");
        sql.append("RI_TRANSACT.SUPPLIER_SN, \n");
        sql.append("RI_TRANSACT.USED_IN_RECEIPT, \n");
        sql.append("RI_TRANSACT.UID_CONFIRMED, \n");
        sql.append("RI_TRANSACT.DATE_CONFIRMED, \n");  // 15
        sql.append("RI_TRANSACT.WHO_CONFIRMED, \n");
        sql.append("RI_TRANSACT.STORED_UID, \n");
        sql.append("RI_TRANSACT.DATE_CODE, \n");
        sql.append("RI_TRANSACT.LOT_CODE, \n");
        sql.append("RI_TRANSACT.HEAT_CODE, \n");  // 20
        sql.append("RI_TRANSACT.TRACE_CODE, \n");
        sql.append("RI_TRANSACT.RAW_UID, \n");
        sql.append("RI_TRANSACT.CONCATENATED_UID, \n");
        sql.append("RI_TRANSACT.HOST_SERIAL_LOT_SUB_KEY, \n");
        sql.append("RI_TRANSACT.HOST_TRANS_QTY, \n");  // 25
        sql.append("RI_TRANSACT.REVISION, \n");
        sql.append("RI_TRANSACT.MOD_LINK_TRANSACT_SN, \n");
        sql.append("RI_TRANSACT.SITE_CODE, \n");
        sql.append("RI_TRANSACT.ARD_NUMBER, \n");
        sql.append("RI_TRANSACT.MANUFACTURER, \n");  // 30
        sql.append("RI_TRANSACT.SYSTEM_LOT, \n");
        sql.append("RI_TRANSACT.HOST_ORDER_NUMBER, \n");
        sql.append("RI_TRANSACT.RI_TRANSACT_PK, \n");
        sql.append("RI_TRANSACT.SHELF_LIFE_EXPIRE, \n");
        sql.append("G_MANUFACTURER.MANUFACTURER_DESC, \n");  // 35
        sql.append("(SELECT\n");
        sql.append("    CASE\n");
        sql.append("      WHEN COUNT (*) = 0\n");
        sql.append("      THEN 'F'\n");
        sql.append("      ELSE 'T'\n");
        sql.append("    END\n");
        sql.append("  FROM SN_UPPER_LEVEL\n");
        sql.append("  WHERE (UL_PART_NUMBER = RI_TRANSACT.PART_NUMBER)\n");
        sql.append("  AND ((RI_TRANSACT.BEGINNING_SN is null AND (UL_SERIAL_NUMBER is null or UL_SERIAL_NUMBER = '')) OR UL_SERIAL_NUMBER = RI_TRANSACT.BEGINNING_SN)\n");
        sql.append("  AND ((RI_TRANSACT.DATE_CODE is null AND (UL_DATE_CODE is null or UL_DATE_CODE = '')) OR UL_DATE_CODE = RI_TRANSACT.DATE_CODE)\n");
        sql.append("  AND ((RI_TRANSACT.LOT_CODE is null AND (UL_LOT_CODE is null or UL_LOT_CODE = '')) OR UL_LOT_CODE = RI_TRANSACT.LOT_CODE)\n");
        sql.append("  AND ((RI_TRANSACT.HEAT_CODE is null AND (UL_HEAT_CODE is null or UL_HEAT_CODE = '')) OR UL_HEAT_CODE = RI_TRANSACT.HEAT_CODE)\n");
        sql.append("  AND ((RI_TRANSACT.TRACE_CODE is null AND (UL_TRACE_CODE is null or UL_TRACE_CODE = '')) OR UL_TRACE_CODE = RI_TRANSACT.TRACE_CODE)\n");
        sql.append("  AND (RI_TRANSACT.RECEIVER_NUM = UL_RECEIVER_NUMBER) \n");
        sql.append("  AND (BUSINESS_UNIT    = RI_TRANSACT.BUSINESS_UNIT)\n");
        sql.append("  AND (R_STATUS         = 'A')\n");
        sql.append(") AS CONFIG_CREATED,\n");
        sql.append("RI_TRANSACT.INVENTORY_ITEM_NUMBER,\n");
        sql.append("RI_TRANSACT.CUSTOM1,\n");   //38
        sql.append("RI_TRANSACT.CUSTOM2,\n");
        sql.append("RI_TRANSACT.CUSTOM3\n");
        sql.append("FROM RI_TRANSACT \n");
        sql.append("LEFT JOIN G_MANUFACTURER ON G_MANUFACTURER.MANUFACTURER = RI_TRANSACT.MANUFACTURER AND G_MANUFACTURER.BUSINESS_UNIT IN ( :buList ) \n");
        sql.append("WHERE RI_TRANSACT.BUSINESS_UNIT = :businessUnit \n");
        sql.append("  AND RI_TRANSACT.RECEIVER_NUM = :receiveNum \n");
        sql.append("  AND RI_TRANSACT.R_STATUS = 'A' \n");
        sql.append("ORDER BY BEGINNING_SN ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("buList", buList);
        query.setParameter("receiveNum", receiverNum);
        query.setParameter("businessUnit", buList.get(0));

        List<Object[]> queryResponse = query.list();

        List<RiTransactDTO> result = new ArrayList<>();

        for(Object[] item : queryResponse) {
            RiTransactDTO dto = new RiTransactDTO();

            dto.setReceiverNum((String)item[0]);
            dto.setPartNumber((String)item[1]);
            dto.setBeginningSn((String)item[2]);
            dto.setEndingSn((String)item[3]);
            dto.setAction((String)item[4]);
            dto.setRStatus((String)item[5]);
            dto.setWhoResp((String)item[6]);
            if(item[7] != null) {
                dto.setQtySn((BigDecimal)item[7]);
            }
            if(item[8] != null) {
                dto.setRiNcsn(((BigDecimal)item[8]).longValue());
            }
            if(item[9] != null) {
                dto.setDateTransact((Date)item[9]);
            }
            if(item[10] != null) {
                dto.setRiTransactSn(((BigDecimal)item[10]).longValue());
            }
            dto.setBusinessUnit((String)item[11]);
            dto.setSupplierSn((String)item[12]);
            dto.setUsedInReceipt((String)item[13]);
            dto.setUidConfirmed((String)item[14]);
            if(item[15] != null) {
                dto.setDateConfirmed((Date)item[15]);
            }
            dto.setWhoConfirmed((String)item[16]);
            dto.setStoredUid((String)item[17]);
            dto.setDateCode((String)item[18]);
            dto.setLotCode((String)item[19]);
            dto.setHeatCode((String)item[20]);
            dto.setTraceCode((String)item[21]);
            dto.setRawUid((String)item[22]);
            dto.setConcatenatedUid((String)item[23]);
            if(item[24] != null) {
                dto.setHostSerialLotSubKey(((BigDecimal)item[24]).longValue());
            }
            if(item[25] != null) {
                dto.setHostTransQty((BigDecimal)item[25]);
            }
            if(item[26] != null) {
                dto.setRevision(((BigDecimal)item[26]).longValue());
            }
            if(item[27] != null) {
                dto.setModLinkTransactSn(((BigDecimal)item[27]).longValue());
            }
            dto.setSiteCode((String)item[28]);
            dto.setArdNumber((String)item[29]);
            dto.setManufacturer((String)item[30]);
            dto.setSystemLot((String)item[31]);
            dto.setHostOrderNumber((String)item[32]);
            if(item[33] != null) {
                dto.setRiTransactPk(((BigDecimal)item[33]).longValue());
            }
            if(item[34] != null) {
                dto.setShelfLifeExpire((Date)item[34]);
            }
            dto.setManufacturerDesc((String)item[35]);
            dto.setConfigCreated(!isNull(item[36]) ? item[36].toString() : null);
            dto.setInventoryItemNumber((String) item[37]);
            dto.setCustom1((String) item[38]);
            dto.setCustom2((String) item[39]);
            dto.setCustom3((String) item[40]);
            result.add(dto);
        }

        return result;
    }

    @Transactional
    public RiTransactDTO getRiTransact(long riTransactSn, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        return getRiTransact(session, riTransactSn, businessUnits);
    }

    public RiTransactDTO getRiTransact(Session session, long riTransactSn, List<String> businessUnits) {
        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT RI_TRANSACT.RECEIVER_NUM, \n");
        sql.append("RI_TRANSACT.PART_NUMBER, \n");
        sql.append("RI_TRANSACT.BEGINNING_SN, \n");
        sql.append("RI_TRANSACT.ENDING_SN, \n");
        sql.append("RI_TRANSACT.ACTION, \n");
        sql.append("RI_TRANSACT.R_STATUS, \n");  // 5
        sql.append("RI_TRANSACT.WHO_RESP, \n");
        sql.append("RI_TRANSACT.QTY_SN, \n");
        sql.append("RI_TRANSACT.RI_NCSN, \n");
        sql.append("RI_TRANSACT.DATE_TRANSACT, \n");
        sql.append("RI_TRANSACT.RI_TRANSACT_SN, \n");  // 10
        sql.append("RI_TRANSACT.BUSINESS_UNIT, \n");
        sql.append("RI_TRANSACT.SUPPLIER_SN, \n");
        sql.append("RI_TRANSACT.USED_IN_RECEIPT, \n");
        sql.append("RI_TRANSACT.UID_CONFIRMED, \n");
        sql.append("RI_TRANSACT.DATE_CONFIRMED, \n");  // 15
        sql.append("RI_TRANSACT.WHO_CONFIRMED, \n");
        sql.append("RI_TRANSACT.STORED_UID, \n");
        sql.append("RI_TRANSACT.DATE_CODE, \n");
        sql.append("RI_TRANSACT.LOT_CODE, \n");
        sql.append("RI_TRANSACT.HEAT_CODE, \n");  // 20
        sql.append("RI_TRANSACT.TRACE_CODE, \n");
        sql.append("RI_TRANSACT.RAW_UID, \n");
        sql.append("RI_TRANSACT.CONCATENATED_UID, \n");
        sql.append("RI_TRANSACT.HOST_SERIAL_LOT_SUB_KEY, \n");
        sql.append("RI_TRANSACT.HOST_TRANS_QTY, \n");  // 25
        sql.append("RI_TRANSACT.REVISION, \n");
        sql.append("RI_TRANSACT.MOD_LINK_TRANSACT_SN, \n");
        sql.append("RI_TRANSACT.SITE_CODE, \n");
        sql.append("RI_TRANSACT.ARD_NUMBER, \n");
        sql.append("RI_TRANSACT.MANUFACTURER, \n");  // 30
        sql.append("RI_TRANSACT.SYSTEM_LOT, \n");
        sql.append("RI_TRANSACT.HOST_ORDER_NUMBER, \n");
        sql.append("RI_TRANSACT.RI_TRANSACT_PK, \n");
        sql.append("RI_TRANSACT.SHELF_LIFE_EXPIRE, \n");
        sql.append("G_MANUFACTURER.MANUFACTURER_DESC, \n");  // 35
        sql.append("RI_TRANSACT.INVENTORY_ITEM_NUMBER, \n");
        sql.append("RI_TRANSACT.CUSTOM1, \n");
        sql.append("RI_TRANSACT.CUSTOM2, \n");
        sql.append("RI_TRANSACT.CUSTOM3 \n");
        sql.append("FROM RI_TRANSACT \n");
        sql.append("LEFT JOIN G_MANUFACTURER ON G_MANUFACTURER.MANUFACTURER = RI_TRANSACT.MANUFACTURER AND G_MANUFACTURER.BUSINESS_UNIT IN ( :businessUnits ) \n");
        sql.append("WHERE RI_TRANSACT.BUSINESS_UNIT = :businessUnit \n");
        sql.append("  AND RI_TRANSACT.RI_TRANSACT_SN = :riTransactSn \n");
        sql.append("  AND RI_TRANSACT.R_STATUS = 'A' \n");
        sql.append("ORDER BY BEGINNING_SN ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnits", businessUnits);
        query.setParameter("riTransactSn", riTransactSn);
        query.setParameter("businessUnit", businessUnits.get(0));

        List<Object[]> queryResponse = query.list();

        if(queryResponse.size() > 0) {
            RiTransactDTO dto = new RiTransactDTO();
            Object[] item = queryResponse.get(0);

            dto.setReceiverNum((String)item[0]);
            dto.setPartNumber((String)item[1]);
            dto.setBeginningSn((String)item[2]);
            dto.setEndingSn((String)item[3]);
            dto.setAction((String)item[4]);
            dto.setRStatus((String)item[5]);
            dto.setWhoResp((String)item[6]);
            if(item[7] != null) {
                dto.setQtySn((BigDecimal)item[7]);
            }
            if(item[8] != null) {
                dto.setRiNcsn(((BigDecimal)item[8]).longValue());
            }
            if(item[9] != null) {
                dto.setDateTransact((Date)item[9]);
            }
            if(item[10] != null) {
                dto.setRiTransactSn(((BigDecimal)item[10]).longValue());
            }
            dto.setBusinessUnit((String)item[11]);
            dto.setSupplierSn((String)item[12]);
            dto.setUsedInReceipt((String)item[13]);
            dto.setUidConfirmed((String)item[14]);
            if(item[15] != null) {
                dto.setDateConfirmed((Date)item[15]);
            }
            dto.setWhoConfirmed((String)item[16]);
            dto.setStoredUid((String)item[17]);
            dto.setDateCode((String)item[18]);
            dto.setLotCode((String)item[19]);
            dto.setHeatCode((String)item[20]);
            dto.setTraceCode((String)item[21]);
            dto.setRawUid((String)item[22]);
            dto.setConcatenatedUid((String)item[23]);
            if(item[24] != null) {
                dto.setHostSerialLotSubKey(((BigDecimal)item[24]).longValue());
            }
            if(item[25] != null) {
                dto.setHostTransQty((BigDecimal)item[25]);
            }
            if(item[26] != null) {
                dto.setRevision(((BigDecimal)item[26]).longValue());
            }
            if(item[27] != null) {
                dto.setModLinkTransactSn(((BigDecimal)item[27]).longValue());
            }
            dto.setSiteCode((String)item[28]);
            dto.setArdNumber((String)item[29]);
            dto.setManufacturer((String)item[30]);
            dto.setSystemLot((String)item[31]);
            dto.setHostOrderNumber((String)item[32]);
            if(item[33] != null) {
                dto.setRiTransactPk(((BigDecimal)item[33]).longValue());
            }
            if(item[34] != null) {
                dto.setShelfLifeExpire((Date)item[34]);
            }
            dto.setManufacturerDesc((String)item[35]);
            dto.setInventoryItemNumber((String) item[36]);
            dto.setCustom1((String)item[37]);
            dto.setCustom2((String)item[38]);
            dto.setCustom3((String)item[39]);

            return dto;
        } else {
            return null;
        }
    }

    @Transactional
    public List<RiTransact> getRiTransactList(String receiverNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getRiTransactList(session, receiverNum, businessUnit);
    }

    public List<RiTransact> getRiTransactList(Session session, String receiverNum, String businessUnit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiTransact> criteria = builder.createQuery(RiTransact.class);
        Root<RiTransact> root = criteria.from(RiTransact.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), businessUnit),
                builder.equal(root.get("receiverNum"), receiverNum),
                builder.equal(root.get("RStatus"), "A"));
        criteria.select(root).orderBy(
                builder.asc(root.get("beginningSn"))
        );
        List<RiTransact> response = session.createQuery(criteria).getResultList();

        return response;
    }

    public List<RiTransact> getRiTransactListMBUEnabled(Session session, String receiverNum, List<String> businessUnits) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiTransact> criteria = builder.createQuery(RiTransact.class);
        Root<RiTransact> root = criteria.from(RiTransact.class);
        criteria.select(root).where(
                builder.in(root.get("businessUnit")).value(businessUnits),
                builder.equal(root.get("receiverNum"), receiverNum),
                builder.equal(root.get("RStatus"), "A"));
        criteria.select(root).orderBy(
                builder.asc(root.get("beginningSn"))
        );
        List<RiTransact> response = session.createQuery(criteria).getResultList();

        return response;
    }

    public int clearNcsnInRiTransact(Session session, long ncsn, String businessUnit) {
        StringBuilder sql = new StringBuilder(128);
        sql.append("UPDATE RI_TRANSACT SET RI_NCSN = NULL \n");
        sql.append("WHERE BUSINESS_UNIT = :busUnit \n");
        sql.append("  AND RI_NCSN = :ncsn ");
        sql.append("  AND R_STATUS = 'A' ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("ncsn", ncsn);
        query.setParameter("busUnit", businessUnit);

        int result = query.executeUpdate();
        return result;
    }

    public List<RiResult> getRiResultPerNcsn(Session session, long ncsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "childNcsn", ncsn));
        List<RiResult> riResults = queryList(RiResult.class, conditions, session);
        return riResults;
    }

    public int clearNcsnInRiResult(Session session, long ncsn, String businessUnit) {
        StringBuilder sql = new StringBuilder(128);
        sql.append("UPDATE RI_RESULT SET CHILD_NCSN = NULL \n");
        sql.append("WHERE BUSINESS_UNIT = :busUnit \n");
        sql.append("  AND CHILD_NCSN = :ncsn ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("ncsn", ncsn);
        query.setParameter("busUnit", businessUnit);

        int result = query.executeUpdate();
        return result;
    }

    @Transactional
    public RiTransact getRiTransactBySerial(String receiverNum, String beginningSn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "receiverNum", receiverNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "beginningSn", beginningSn));

        RiTransact response = querySingle(session, RiTransact.class, conditions);
        return response;
    }

    @Transactional
    public List<RiTransact> getRiTransactListByLotCode(String lotCode, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiTransact> criteria = builder.createQuery(RiTransact.class);
        Root<RiTransact> root = criteria.from(RiTransact.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), businessUnit),
                builder.equal(root.get("lotCode"), lotCode),
                builder.equal(root.get("RStatus"), "A"));
        criteria.select(root).orderBy(
                builder.asc(root.get("beginningSn"))
        );
        List<RiTransact> response = session.createQuery(criteria).getResultList();

        return response;
    }

    @Transactional
    public List<RiTransact> getRiTransactListByTraceCode(String traceCode, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiTransact> criteria = builder.createQuery(RiTransact.class);
        Root<RiTransact> root = criteria.from(RiTransact.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), businessUnit),
                builder.equal(root.get("traceCode"), traceCode),
                builder.equal(root.get("RStatus"), "A"));
        List<RiTransact> response = session.createQuery(criteria).getResultList();

        return response;
    }

    @Transactional
    public List<RiTransact> getRiTransactListByDateCode(String dateCode, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiTransact> criteria = builder.createQuery(RiTransact.class);
        Root<RiTransact> root = criteria.from(RiTransact.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), businessUnit),
                builder.equal(root.get("dateCode"), dateCode),
                builder.equal(root.get("RStatus"), "A"));
        List<RiTransact> response = session.createQuery(criteria).getResultList();

        return response;
    }

    @Transactional
    public List<RiTransact> getRiTransactListByHeatCode(String heatCode, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiTransact> criteria = builder.createQuery(RiTransact.class);
        Root<RiTransact> root = criteria.from(RiTransact.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), businessUnit),
                builder.equal(root.get("heatCode"), heatCode),
                builder.equal(root.get("RStatus"), "A"));
        List<RiTransact> response = session.createQuery(criteria).getResultList();

        return response;
    }

    public List<RiTransact> getRiTransactList(Session session, String partNum, List<String> buList, String receiverNum) {
        List<RiTransact> response = new ArrayList<>();
        if (buList != null && !buList.isEmpty()) {
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<RiTransact> criteria = builder.createQuery(RiTransact.class);
            Root<RiTransact> root = criteria.from(RiTransact.class);

            final List<Predicate> predicates = new ArrayList<>(4);
            predicates.add(builder.in(root.get("businessUnit")).value(buList));
            if (StringUtils.isNotEmpty(partNum)) {
                predicates.add(builder.equal(root.get("partNumber"), partNum));
            }
            predicates.add(builder.equal(root.get("RStatus"), "A"));
            predicates.add(builder.equal(root.get("receiverNum"), receiverNum));
            // Build Predicate List Ends
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

            response = session.createQuery(criteria).getResultList();
        }
        return response;
    }

    @Transactional
    public List<RiTransact> getRiTransactForListActive(Session session, String partNum, List<String> buList, String receiverNum, List<String> serialNums) {
        return getRiTransactForListActive(session, partNum,  buList, receiverNum, serialNums, "");
    }

    @Transactional
    public List<RiTransact> getRiTransactForListActive(Session session, String partNum, List<String> buList, String receiverNum, List<String> serialNums, String inspOrigin) {
        StringBuilder sb = new StringBuilder(2048);

        sb.append("SELECT rt.RECEIVER_NUM, rt.PART_NUMBER, rt.BEGINNING_SN, rt.ENDING_SN, rt.ACTION, rt.R_STATUS, \n"
                + "       rt.WHO_RESP, rt.QTY_SN, rt.RI_NCSN, rt.DATE_TRANSACT, rt.RI_TRANSACT_SN, rt.BUSINESS_UNIT, rt.SUPPLIER_SN,  \n"
                + "       rt.USED_IN_RECEIPT, rt.UID_CONFIRMED, rt.DATE_CONFIRMED, rt.WHO_CONFIRMED, rt.STORED_UID, rt.DATE_CODE, \n"
                + "       rt.LOT_CODE, rt.HEAT_CODE, rt.TRACE_CODE, rt.RAW_UID, rt.CONCATENATED_UID, rt.HOST_SERIAL_LOT_SUB_KEY, \n"
                + "       rt.HOST_TRANS_QTY, rt.REVISION, rt.MOD_LINK_TRANSACT_SN, rt.SITE_CODE, rt.ARD_NUMBER, rt.MANUFACTURER,\n"
                + "       rt.SYSTEM_LOT, rt.HOST_ORDER_NUMBER, rt.RI_TRANSACT_PK, rt.SHELF_LIFE_EXPIRE, rt.INVENTORY_ITEM_NUMBER,\n"
                + "       rt.CUSTOM1, rt.CUSTOM2, rt.CUSTOM3  \n"
                + "       FROM RI_TRANSACT rt \n");
        if(isNullorEmpty(inspOrigin)) {
            sb.append("       LEFT JOIN RI_RECORD rr ON rr.RECEIVER_NUM = rt.RECEIVER_NUM AND rr.BUSINESS_UNIT = rt.BUSINESS_UNIT \n");
        } else {
            sb.append("       JOIN RI_RECORD rr ON rr.RECEIVER_NUM = rt.RECEIVER_NUM AND rr.BUSINESS_UNIT = rt.BUSINESS_UNIT AND rr.INSP_ORIGIN = :inspOrigin\n");
        }
        sb.append("       LEFT JOIN SR_RECEIVER sr ON sr.RECEIVER_NUM = rt.RECEIVER_NUM AND sr.BUSINESS_UNIT = rt.BUSINESS_UNIT \n"
                + "       WHERE rt.R_STATUS <> 'I' AND (rr.R_STATUS != 'I' OR rr.R_STATUS is NUll) AND (sr.R_STATUS  <> 'I' OR sr.R_STATUS is NULL) \n"
                + "       AND rt.BUSINESS_UNIT IN (:buList) AND rt.PART_NUMBER = :partNumber AND rt.R_STATUS = 'A'\n");
        if (serialNums != null && !serialNums.isEmpty()) {
            // TWJ-6383 - To handle more than 2100 serials in List
            List<String> serialNumsWithQuote = new ArrayList<>();
            for (String serial : serialNums) {
                serialNumsWithQuote.add(StringHelper.stringToSQLString(serial));
            }
            sb.append("      AND ");
            sb.append(getInClause("rt.BEGINNING_SN", serialNumsWithQuote));
//            sb.append("      AND rt.BEGINNING_SN  IN (:beginningSn)\n");
        }
        if (StringUtils.isNotEmpty(receiverNum)) {
            sb.append("      AND rt.RECEIVER_NUM <> :receiverNum\n");
        }


        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameterList("buList", buList);
        query.setParameter("partNumber", partNum);
//        if (serialNums != null && !serialNums.isEmpty()) {
//            query.setParameterList("beginningSn", serialNums);
//        }
        if (StringUtils.isNotEmpty(receiverNum)) {
            query.setParameter("receiverNum", receiverNum);
        }
        if(!isNullorEmpty(inspOrigin)) {
            query.setParameter("inspOrigin", inspOrigin);
        }


        List<Object[]> results = query.list();
        List<RiTransact> response = new ArrayList<>();

        if(!isNull(results) && !results.isEmpty()) {
            for(Object[] result : results) {
                RiTransact dto = new RiTransact();
                dto.setReceiverNum((String)result[0]);
                dto.setPartNumber((String)result[1]);
                dto.setBeginningSn((String)result[2]);
                dto.setEndingSn((String)result[3]);
                dto.setAction((String)result[4]);
                dto.setRStatus((String)result[5]);
                dto.setWhoResp((String)result[6]);
                dto.setQtySn(result[7] != null ? new BigDecimal(((Number)result[7]).toString()) : null);
                dto.setRiNcsn(result[8] != null ? Long.parseLong(((Number)result[8]).toString()) : 0);
                dto.setDateTransact((Date)result[9]);
                dto.setRiTransactSn(result[10] != null ? Long.parseLong(((Number)result[10]).toString()) : 0);
                dto.setBusinessUnit((String)result[11]);
                dto.setSupplierSn((String)result[12]);
                dto.setUsedInReceipt((String)result[13]);
                dto.setUidConfirmed((String)result[14]);
                dto.setDateConfirmed((Date)result[15]);
                dto.setWhoConfirmed((String)result[16]);
                dto.setStoredUid((String)result[17]);
                dto.setDateCode((String)result[18]);
                dto.setLotCode((String)result[19]);
                dto.setHeatCode((String)result[20]);
                dto.setTraceCode((String)result[21]);
                dto.setRawUid((String)result[22]);
                dto.setConcatenatedUid((String)result[23]);
                dto.setHostSerialLotSubKey(result[24] != null ? Long.parseLong(((Number)result[24]).toString()) : 0);
                dto.setHostTransQty(result[25] != null ? new BigDecimal(((Number)result[25]).toString()) : null);
                dto.setRevision(result[26] != null ? Long.parseLong(((Number)result[26]).toString()) : 0);
                dto.setModLinkTransactSn(result[27] != null ? Long.parseLong(((Number)result[27]).toString()) : 0);
                dto.setSiteCode((String)result[28]);
                dto.setArdNumber((String)result[29]);
                dto.setManufacturer((String)result[30]);
                dto.setSystemLot((String)result[31]);
                dto.setHostOrderNumber((String)result[32]);
                dto.setRiTransactPk(result[33] != null ? Long.parseLong(((Number)result[33]).toString()) : 0);
                dto.setShelfLifeExpire((Date)result[34]);
                dto.setInventoryItemNumber((String) result[35]);
                dto.setCustom1((String) result[36]);
                dto.setCustom2((String) result[37]);
                dto.setCustom3((String) result[38]);
                response.add(dto);
            }
        }

        return response;
    }


    @Transactional
    public RiSetupResponseDTO getRiSetup(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        return getRiSetup(session, businessUnit);
    }

    public RiSetupResponseDTO getRiSetup(Session session, String businessUnit) {

        RiSetupResponseDTO response = new RiSetupResponseDTO();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiSetup> criteria = builder.createQuery(RiSetup.class);
        Root<RiSetup> root = criteria.from(RiSetup.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), businessUnit)
        );
        criteria.select(root).orderBy(
                builder.desc(root.get("risetupSn"))
        );
        List<RiSetup> setupList = session.createQuery(criteria).getResultList();

        if(!setupList.isEmpty()) {
            response.setRiSetup(setupList.get(0));

            List<RiSetupHistDTO> histList = new ArrayList<>();

            for(RiSetup riSetup : setupList) {
                RiSetupHistDTO dto = new RiSetupHistDTO();
                dto.setRisetupSn(riSetup.getRisetupSn());
                dto.setRevisedBy(riSetup.getRevisedBy());
                dto.setRevisionDate(riSetup.getRevisionDate());
                histList.add(dto);
            }

            response.setHistoryList(histList);
        }

        return response;
    }

    @Transactional
    public RiSetup getRiSetupVersion(String businessUnit, long risetupSn) {

        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiSetup> criteria = builder.createQuery(RiSetup.class);
        Root<RiSetup> root = criteria.from(RiSetup.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), businessUnit),
                builder.equal(root.get("risetupSn"), risetupSn)
        );
        List<RiSetup> setupList = session.createQuery(criteria).getResultList();

        if(!setupList.isEmpty()) {
            return setupList.get(0);
        }

        return null;
    }

    @Transactional
    public List<RiPriorityByInspDTO> getRiPriorityByInspList(RiPriorityByInspListRequestDTO request, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder(2048);

        sb.append("SELECT RI_RECORD.INSP_PRIORITY,\n"
                + "       RI_RECORD.RECEIVER_NUM,\n"
                + "       RI_RECORD.PO_NUMBER,\n"
                + "       RI_RECORD.LINE_NUMBER,\n"
                + "       RI_RECORD.LOT_QTY,\n"
                + "       RI_RECORD.LOCATION,\n"
                + "       RI_RECORD.PART_NUMBER,\n"
                + "       RI_RECORD.SUPPLIER,\n"
                + "       G_VENDOR.V_NAME,\n"
                + "       RI_RECORD.DUE_DATE,\n"
                + "       RI_RECORD.DATE_REC,\n"
                + "       RI_RECORD.INSP_STATUS,\n"
                + "       RI_RECORD.WDS_PROJECT,\n"
                + "       RI_RECORD.SITE_CODE,\n"
                + "       RI_RECORD.RISN,\n"
                + "       RI_RECORD.BUSINESS_UNIT\n"
                + "FROM RI_RECORD RI_RECORD\n"
                + "      LEFT JOIN G_VENDOR G_VENDOR\n"
                + "          ON     (RI_RECORD.SUPPLIER = G_VENDOR.V_NUMBER)\n"
                + "             AND (G_VENDOR.BUSINESS_UNIT IN (:businessUnitList))\n"
                + "WHERE RI_RECORD.R_STATUS = 'A'\n"
                + "      AND RI_RECORD.RISN > 0\n"
                + "      AND RI_RECORD.INSP_ORIGIN <> 'S'\n"
                + "      AND RI_RECORD.DATE_COMPLETED IS NULL\n"
                + "      AND RI_RECORD.BUSINESS_UNIT IN (:businessUnitList)\n");
        if(!isNullorEmpty(request.getReceiverNum())) {
            if(request.getReceiverNum().contains("%") || request.getReceiverNum().contains("_")) {
                sb.append("      AND (RI_RECORD.RECEIVER_NUM LIKE :receiverNum)\n");
            } else {
                sb.append("      AND (RI_RECORD.RECEIVER_NUM = :receiverNum)\n");
            }
        }
        if(!isNullorEmpty(request.getPoNumber())) {
            if(request.getPoNumber().contains("%") || request.getPoNumber().contains("_")) {
                sb.append("      AND (RI_RECORD.PO_NUMBER LIKE :poNumber)\n");
            } else {
                sb.append("      AND (RI_RECORD.PO_NUMBER = :poNumber)\n");
            }
        }
        if(!isNull(request.getLineNumber())) {
            sb.append("      AND (RI_RECORD.LINE_NUMBER = :lineNumber)\n");
        }
        if(!isNullorEmpty(request.getSupplier())) {
            if(request.getSupplier().contains("%") || request.getSupplier().contains("_")) {
                sb.append("      AND (RI_RECORD.SUPPLIER LIKE :supplier)\n");
            } else {
                sb.append("      AND (RI_RECORD.SUPPLIER = :supplier)\n");
            }
        }
        if(!isNullorEmpty(request.getInspPriority())) {
            if(request.getInspPriority().contains("%") || request.getInspPriority().contains("_")) {
                sb.append("      AND (RI_RECORD.INSP_PRIORITY LIKE :inspPriority)\n");
            } else {
                sb.append("      AND (RI_RECORD.INSP_PRIORITY = :inspPriority)\n");
            }
        }
        if(!isNullorEmpty(request.getInspStatus())) {
            if(request.getInspStatus().contains("%") || request.getInspStatus().contains("_")) {
                sb.append("      AND (RI_RECORD.INSP_STATUS LIKE :inspStatus)\n");
            } else {
                sb.append("      AND (RI_RECORD.INSP_STATUS = :inspStatus)\n");
            }
        }
        if(!isNullorEmpty(request.getPartNumber())) {
            if(request.getPartNumber().contains("%") || request.getPartNumber().contains("_")) {
                sb.append("      AND (RI_RECORD.PART_NUMBER LIKE :partNumber)\n");
            } else {
                sb.append("      AND (RI_RECORD.PART_NUMBER = :partNumber)\n");
            }
        }
        if(!isNullorEmpty(request.getSiteCode())) {
            if(request.getSiteCode().contains("%") || request.getSiteCode().contains("_")) {
                sb.append("      AND (RI_RECORD.SITE_CODE LIKE :siteCode)\n");
            } else {
                sb.append("      AND (RI_RECORD.SITE_CODE = :siteCode)\n");
            }
        }
        if(!isNull(request.getRisn())) {
            sb.append("     AND (RI_RECORD.RISN = :risn)\n");
        }

        sb.append("ORDER BY RI_RECORD.INSP_PRIORITY DESC,\n"
                + "         RI_RECORD.DUE_DATE,\n"
                + "         RI_RECORD.PO_NUMBER,\n"
                + "         RI_RECORD.LINE_NUMBER");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        if(!isNullorEmpty(request.getReceiverNum())) {
            query.setParameter("receiverNum", request.getReceiverNum());
        }
        if(!isNullorEmpty(request.getPoNumber())) {
            query.setParameter("poNumber", request.getPoNumber());
        }
        if(!isNull(request.getLineNumber())) {
            query.setParameter("lineNumber", request.getLineNumber());
        }
        if(!isNullorEmpty(request.getSupplier())) {
            query.setParameter("supplier", request.getSupplier());
        }
        if(!isNullorEmpty(request.getInspPriority())) {
            query.setParameter("inspPriority", request.getInspPriority());
        }
        if(!isNullorEmpty(request.getInspStatus())) {
            query.setParameter("inspStatus", request.getInspStatus());
        }
        if(!isNullorEmpty(request.getPartNumber())) {
            query.setParameter("partNumber", request.getPartNumber());
        }
        if(!isNullorEmpty(request.getSiteCode())) {
            query.setParameter("siteCode", request.getSiteCode());
        }
        if(!isNull(request.getRisn())) {
            query.setParameter("risn", request.getRisn());
        }

        List<Object[]> results = query.list();
        List<RiPriorityByInspDTO> response = new ArrayList<>();

        if(!isNull(results) && !results.isEmpty()) {
            for(Object[] result : results) {
                RiPriorityByInspDTO dto = new RiPriorityByInspDTO();
                dto.setInspPriority((String)result[0]);
                dto.setReceiverNum((String)result[1]);
                dto.setPoNumber((String)result[2]);
                dto.setLineNumber(result[3] != null ? Long.parseLong(((Number)result[3]).toString()) : null);
                dto.setLotQty(result[4] != null ? new BigDecimal(((Number)result[4]).toString()) : null);
                dto.setLocation((String)result[5]);
                dto.setPartNumber((String)result[6]);
                dto.setSupplier((String)result[7]);
                dto.setSupplierName((String)result[8]);
                dto.setDueDate((Date)result[9]);
                dto.setDateRec((Date)result[10]);
                dto.setInspStatus((String)result[11]);
                dto.setWdsProject((String)result[12]);
                dto.setSiteCode((String)result[13]);
                dto.setRisn(result[14] != null ? Long.parseLong(((Number)result[14]).toString()) : 0);
                dto.setBusinessUnit((String)result[15]);
                response.add(dto);
            }
        }

        return response;
    }

    @Transactional
    public List<RiMaintainLocByInspDTO> getRiMaintainLocByInspList(RiMaintainLocByInspListRequestDTO request, List<String> businessUnitList, int limit) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder(2048);

        sb.append("SELECT RI_RECORD.RECEIVER_NUM,\n"
                + "       RI_RECORD.PO_NUMBER,\n"
                + "       RI_RECORD.LOCATION,\n"
                + "       RI_RECORD.PART_NUMBER,\n"
                + "       RI_RECORD.SUPPLIER,\n"
                + "       G_VENDOR.V_NAME,\n"
                + "       RI_RECORD.DATE_REC,\n"
                + "       RI_RECORD.SITE_CODE,\n"
                + "       RI_RECORD.RISN,\n"
                + "       RI_RECORD.BUSINESS_UNIT,\n"
                + "       RI_RECORD.WDS_PROJECT,\n"
                + "       RI_RECORD.WAREHOUSE,\n"
                + "       RI_RECORD.FACTORY_CODE\n"
                + "FROM RI_RECORD RI_RECORD\n"
                + "      LEFT JOIN G_VENDOR G_VENDOR\n"
                + "          ON     (RI_RECORD.SUPPLIER = G_VENDOR.V_NUMBER)\n"
                + "             AND (G_VENDOR.BUSINESS_UNIT IN (:businessUnitList))\n"
                + "WHERE RI_RECORD.R_STATUS = 'A'\n"
                + "      AND RI_RECORD.RISN > 0\n"
                + "      AND RI_RECORD.INSP_ORIGIN <> 'S'\n"
                + "      AND RI_RECORD.DATE_COMPLETED IS NULL\n"
                + "      AND RI_RECORD.BUSINESS_UNIT IN (:businessUnitList)\n");
        if(!isNullorEmpty(request.getReceiverNum())) {
            if(request.getReceiverNum().contains("%") || request.getReceiverNum().contains("_")) {
                sb.append("      AND (RI_RECORD.RECEIVER_NUM LIKE :receiverNum)\n");
            } else {
                sb.append("      AND (RI_RECORD.RECEIVER_NUM = :receiverNum)\n");
            }
        }
        if(!isNullorEmpty(request.getPoNumber())) {
            if(request.getPoNumber().contains("%") || request.getPoNumber().contains("_")) {
                sb.append("      AND (RI_RECORD.PO_NUMBER LIKE :poNumber)\n");
            } else {
                sb.append("      AND (RI_RECORD.PO_NUMBER = :poNumber)\n");
            }
        }
        if(!isNullorEmpty(request.getSupplier())) {
            if(request.getSupplier().contains("%") || request.getSupplier().contains("_")) {
                sb.append("      AND (RI_RECORD.SUPPLIER LIKE :supplier)\n");
            } else {
                sb.append("      AND (RI_RECORD.SUPPLIER = :supplier)\n");
            }
        }
        if(!isNullorEmpty(request.getPartNumber())) {
            if(request.getPartNumber().contains("%") || request.getPartNumber().contains("_")) {
                sb.append("      AND (RI_RECORD.PART_NUMBER LIKE :partNumber)\n");
            } else {
                sb.append("      AND (RI_RECORD.PART_NUMBER = :partNumber)\n");
            }
        }
        if(!isNullorEmpty(request.getSiteCode())) {
            if(request.getSiteCode().contains("%") || request.getSiteCode().contains("_")) {
                sb.append("      AND (RI_RECORD.SITE_CODE LIKE :siteCode)\n");
            } else {
                sb.append("      AND (RI_RECORD.SITE_CODE = :siteCode)\n");
            }
        }
        if(!isNullorEmpty(request.getLocation())) {
            if(request.getLocation().contains("%") || request.getLocation().contains("_")) {
                sb.append("      AND (RI_RECORD.LOCATION LIKE :location)\n");
            } else {
                sb.append("      AND (RI_RECORD.LOCATION = :location)\n");
            }
        }
        if(!isNullorEmpty(request.getWarehouse())) {
            if(request.getWarehouse().contains("%") || request.getWarehouse().contains("_")) {
                sb.append("      AND (RI_RECORD.WAREHOUSE LIKE :warehouse)\n");
            } else {
                sb.append("      AND (RI_RECORD.WAREHOUSE = :warehouse)\n");
            }
        }
        if(!isNullorEmpty(request.getFactoryCode())) {
            if(request.getFactoryCode().contains("%") || request.getFactoryCode().contains("_")) {
                sb.append("      AND (RI_RECORD.FACTORY_CODE LIKE :factoryCode)\n");
            } else {
                sb.append("      AND (RI_RECORD.FACTORY_CODE = :factoryCode)\n");
            }
        }
        if(!isNull(request.getDateRecFrom())) {
            sb.append("     AND (RI_RECORD.DATE_REC >= :dateRecFrom)\n");
        }
        if(!isNull(request.getDateRecTo())) {
            sb.append("     AND (RI_RECORD.DATE_REC <= :dateRecTo)\n");
        }
        if(!isNull(request.getRisn())) {
            sb.append("     AND (RI_RECORD.RISN = :risn)\n");
        }

        sb.append("ORDER BY RI_RECORD.RECEIVER_NUM");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        if(!isNullorEmpty(request.getReceiverNum())) {
            query.setParameter("receiverNum", request.getReceiverNum());
        }
        if(!isNullorEmpty(request.getPoNumber())) {
            query.setParameter("poNumber", request.getPoNumber());
        }
        if(!isNullorEmpty(request.getSupplier())) {
            query.setParameter("supplier", request.getSupplier());
        }
        if(!isNullorEmpty(request.getPartNumber())) {
            query.setParameter("partNumber", request.getPartNumber());
        }
        if(!isNullorEmpty(request.getSiteCode())) {
            query.setParameter("siteCode", request.getSiteCode());
        }
        if(!isNullorEmpty(request.getLocation())) {
            query.setParameter("location", request.getLocation());
        }
        if(!isNullorEmpty(request.getWarehouse())) {
            query.setParameter("warehouse", request.getWarehouse());
        }
        if(!isNullorEmpty(request.getFactoryCode())) {
            query.setParameter("factoryCode", request.getFactoryCode());
        }
        if(!isNull(request.getDateRecFrom())) {
            query.setParameter("dateRecFrom", request.getDateRecFrom());
        }
        if(!isNull(request.getDateRecTo())) {
            query.setParameter("dateRecTo", request.getDateRecTo());
        }
        if(!isNull(request.getRisn())) {
            query.setParameter("risn", request.getRisn());
        }
        if (limit > 0) {
            query.setMaxResults(limit);
        }

        List<Object[]> results = query.list();
        List<RiMaintainLocByInspDTO> response = new ArrayList<>();

        if(!isNull(results) && !results.isEmpty()) {
            for(Object[] result : results) {
                RiMaintainLocByInspDTO dto = new RiMaintainLocByInspDTO();
                dto.setReceiverNum((String)result[0]);
                dto.setPoNumber((String)result[1]);
                dto.setLocation((String)result[2]);
                dto.setPartNumber((String)result[3]);
                dto.setSupplier((String)result[4]);
                dto.setSupplierName((String)result[5]);
                dto.setDateRec((Date)result[6]);
                dto.setSiteCode((String)result[7]);
                dto.setRisn(result[8] != null ? Long.parseLong(((Number)result[8]).toString()) : 0);
                dto.setBusinessUnit((String)result[9]);
                dto.setWdsProject((String)result[10]);
                dto.setWarehouse((String)result[11]);
                dto.setFactoryCode((String)result[12]);
                response.add(dto);
            }
        }

        return response;
    }

    @Transactional
    public List<RiPriorityWithNamesDTO> getRiPriorityList(RiPriorityListRequestDTO request, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder(2048);
        sb.append("SELECT RI_PRIORITY.RI_PRIORITY_PK,\n"
                + "       RI_PRIORITY.PART_NUMBER,\n"
                + "       RI_PRIORITY.PO_NUMBER,\n"
                + "       RI_PRIORITY.LINE_NUMBER,\n"
                + "       RI_PRIORITY.DATE_ADDED,\n"
                + "       RI_PRIORITY.ADDED_BY,\n");

        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sb.append("       AC_IDS_ADDED_BY.FIRSTNAME || ' ' || AC_IDS_ADDED_BY.LASTNAME, \n");
        } else {
            sb.append("       ISNULL(AC_IDS_ADDED_BY.FIRSTNAME, '') + ' ' + ISNULL(AC_IDS_ADDED_BY.LASTNAME, '') AS ADDED_BY_NAME, \n");
        }

        sb.append("       RI_PRIORITY.CLEAR_DATE,\n"
                + "       RI_PRIORITY.EDIT_DATE,\n"
                + "       RI_PRIORITY.EDIT_BY,\n");

        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sb.append("       AC_IDS_EDIT_BY.FIRSTNAME || ' ' || AC_IDS_EDIT_BY.LASTNAME,\n");
        } else {
            sb.append("       ISNULL(AC_IDS_EDIT_BY.FIRSTNAME, '') + ' ' + ISNULL(AC_IDS_EDIT_BY.LASTNAME, '') AS EDITED_BY_NAME, \n");
        }

        sb.append("       RI_PRIORITY.INSP_PRIORITY,\n"
                + "       RI_PRIORITY.BUSINESS_UNIT,\n"
                + "       RI_PRIORITY.RI_PRIORITY_SN,\n"
                + "       RI_PRIORITY.PROJECT\n"
                + "FROM RI_PRIORITY RI_PRIORITY\n"
                + "      LEFT JOIN AC_IDS AC_IDS_ADDED_BY\n"
                + "          ON     (RI_PRIORITY.ADDED_BY = AC_IDS_ADDED_BY.LOGINID)\n"
                + //"             --AND (AC_IDS_ADDED_BY.BUSINESS_UNIT IN (:businessUnitList))\n" +
                "      LEFT JOIN AC_IDS AC_IDS_EDIT_BY\n"
                + "          ON     (RI_PRIORITY.ADDED_BY = AC_IDS_EDIT_BY.LOGINID)\n"
                + //"             --AND (AC_IDS_EDIT_BY.BUSINESS_UNIT IN (:businessUnitList))\n" +
                "WHERE RI_PRIORITY.BUSINESS_UNIT IN (:businessUnitList)\n");
        if(!isNullorEmpty(request.getInspPriority())) {
            sb.append("  AND RI_PRIORITY.INSP_PRIORITY = :inspPriority\n");
        }
        if(!isNullorEmpty(request.getPartNumber())) {
            if(request.getPartNumber().contains("%") || request.getPartNumber().contains("_")) {
                sb.append("  AND RI_PRIORITY.PART_NUMBER LIKE :partNumber\n");
            } else {
                sb.append("  AND RI_PRIORITY.PART_NUMBER = :partNumber\n");
            }
        }
        if(!isNullorEmpty(request.getPoNumber())) {
            if(request.getPoNumber().contains("%") || request.getPoNumber().contains("_")) {
                sb.append("  AND RI_PRIORITY.PO_NUMBER LIKE :poNumber\n");
            } else {
                sb.append("  AND RI_PRIORITY.PO_NUMBER = :poNumber\n");
            }
        }
        if(!isNull(request.getLineNumber())) {
            sb.append("  AND RI_PRIORITY.LINE_NUMBER = :lineNumber\n");
        }
        if(!isNullorEmpty(request.getProject())) {
            if(request.getProject().contains("%") || request.getProject().contains("_")) {
                sb.append("  AND RI_PRIORITY.PROJECT LIKE :project\n");
            } else {
                sb.append("  AND RI_PRIORITY.PROJECT = :project\n");
            }
        }
        if(!isNull(request.getRiPrioritySn())) {
            sb.append("  AND RI_PRIORITY.RI_PRIORITY_SN = :riPrioritySn\n");
        }
        if(request.isOnlyWithPartNumber()) {
            sb.append("  AND RI_PRIORITY.PART_NUMBER IS NOT NULL\n");
        }
        if(request.isOnlyWithPoLineNumber()) {
            sb.append(" AND ((RI_PRIORITY.PO_NUMBER IS NOT NULL) OR (RI_PRIORITY.LINE_NUMBER IS NOT NULL))\n");
        }
        if(request.isOnlyWithProject()) {
            sb.append(" AND RI_PRIORITY.PROJECT IS NOT NULL\n");
        }
        sb.append("ORDER BY RI_PRIORITY.INSP_PRIORITY DESC,\n"
                + "         RI_PRIORITY.PO_NUMBER,\n"
                + "         RI_PRIORITY.LINE_NUMBER");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        if(!isNullorEmpty(request.getInspPriority())) {
            query.setParameter("inspPriority", request.getInspPriority());
        }
        if(!isNullorEmpty(request.getPartNumber())) {
            query.setParameter("partNumber", request.getPartNumber());
        }
        if(!isNullorEmpty(request.getPoNumber())) {
            query.setParameter("poNumber", request.getPoNumber());
        }
        if(!isNull(request.getLineNumber())) {
            query.setParameter("lineNumber", request.getLineNumber());
        }
        if(!isNullorEmpty(request.getProject())) {
            query.setParameter("project", request.getProject());
        }
        if(!isNull(request.getRiPrioritySn())) {
            query.setParameter("riPrioritySn", request.getRiPrioritySn());
        }

        List<Object[]> results = query.list();
        List<RiPriorityWithNamesDTO> response = new ArrayList<>();

        if(!isNull(results) && !results.isEmpty()) {
            for(Object[] result : results) {
                RiPriorityWithNamesDTO dto = new RiPriorityWithNamesDTO();
                dto.setRiPriorityPk(Long.parseLong(((Number)result[0]).toString()));
                dto.setPartNumber((String)result[1]);
                dto.setPoNumber((String)result[2]);
                dto.setLineNumber(result[3] != null ? Long.parseLong(((Number)result[3]).toString()) : null);
                dto.setDateAdded((Date)result[4]);
                dto.setAddedBy((String)result[5]);
                dto.setAddedByName((String)result[6]);
                dto.setClearDate((Date)result[7]);
                dto.setEditDate((Date)result[8]);
                dto.setEditBy((String)result[9]);
                dto.setEditByName((String)result[10]);
                dto.setInspPriority((String)result[11]);
                dto.setBusinessUnit((String)result[12]);
                dto.setRiPrioritySn(Long.parseLong(((Number)result[13]).toString()));
                dto.setProject((String)result[14]);
                response.add(dto);
            }
        }

        return response;
    }

    @Transactional
    public RiPriority getRiPriority(String businessUnit, long riPrioritySn) {

        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiPriority> criteria = builder.createQuery(RiPriority.class);
        Root<RiPriority> root = criteria.from(RiPriority.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), businessUnit),
                builder.equal(root.get("riPrioritySn"), riPrioritySn)
        );
        List<RiPriority> priorityList = session.createQuery(criteria).getResultList();

        if(!priorityList.isEmpty()) {
            return priorityList.get(0);
        }

        return null;
    }

    public void updateSaveRiPriority(RiPriority record, boolean isNew) {

        Transaction tx = null;
        ZNextId zNextIdNonconform = null;
        if(record.getRiPrioritySn() == 0 && isNew) {
            zNextIdNonconform = getNext("RI_PRIORITY", record.getBusinessUnit(), "RI_PRIORITY_SN");
            record.setRiPrioritySn(zNextIdNonconform.getNextId());
        }
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(isNew) {
                session.save(record);
            } else {
                session.update(record);
            }
            tx.commit();
            session.close();
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }

    @Transactional
    public void deleteRiPriority(RiPriority record) {
        Session session = sessionFactory.getCurrentSession();
        session.delete(record);
    }

    @Transactional
    public long getMaxRisetupSn(String businessUnit) {
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT MAX(RISETUP_SN) AS MAXSN FROM RI_SETUP WHERE BUSINESS_UNIT = :bu ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addScalar("MAXSN", StandardBasicTypes.LONG);
        query.setParameter("bu", businessUnit);
        long max = (Long)query.uniqueResult();
        return max;
    }

    public long getMaxCritCodeOrder(Session session, long risn, String businessUnit, Boolean isSourceInspection) {
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT MAX(CRIT_CODE_ORDER) AS MAXORD \n");
        if (isSourceInspection) {
            sql.append("FROM RI_SRC_RESULT \n");
            sql.append("WHERE BUSINESS_UNIT = :bu and SRCSN = :sn ");
        } else {
            sql.append("FROM RI_RESULT \n");
        sql.append("WHERE BUSINESS_UNIT = :bu and RISN = :sn ");
        }

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addScalar("MAXORD", StandardBasicTypes.LONG);
        query.setParameter("bu", businessUnit);
        query.setParameter("sn", risn);
        long max = query.uniqueResult() != null ? (Long)query.uniqueResult() : 0L;
        return max;
    }


    public List<RiRecord> getRiRecordsByPart(Session session, List<String> buList, String partNumber) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiRecord> criteria = builder.createQuery(RiRecord.class);
        Root<RiRecord> root = criteria.from(RiRecord.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.in(root.get("businessUnit")).value(buList));
        predicates.add(builder.equal(root.get("partNumber"), partNumber));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.orderBy(builder.asc(root.get("risn")));

        List<RiRecord> response = session.createQuery(criteria).getResultList();

        return response;
    }

    public List<RiClauseDTO> getClauseList(Session session, Long risn, String businessUnit) {
        List<RiClauseDTO> response = new ArrayList<>();

        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT RRC.RISN, \n");
        sql.append("    RRC.BUSINESS_UNIT, \n");
        sql.append("    RRC.CLAUSE_CODE, \n");
        sql.append("    GC.CLAUSE_DESC, \n");
        sql.append("    RRC.CLAUSE_MTSN, \n");
        sql.append("    RRC.ATTACHMENT_GRP, \n");  // 5
        sql.append("    RRC.ORIG_BUSINESS_UNIT, \n");
        sql.append("    RI_RECEIVER_CLAUSE_PK \n");
        sql.append("FROM RI_RECEIVER_CLAUSE RRC \n");
        sql.append("INNER JOIN G_CLAUSE_CODE GC ON GC.CLAUSE_CODE = RRC.CLAUSE_CODE AND GC.BUSINESS_UNIT = RRC.ORIG_BUSINESS_UNIT \n");
        sql.append("WHERE RRC.RISN = :risn \n");
        sql.append("AND RRC.BUSINESS_UNIT = :busUnit");

        logger.debug(sql.toString());
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("risn", risn);
        query.setParameter("busUnit", businessUnit);

        List<Object[]> results = query.list();
        if(results != null) {
            for(Object[] item : results) {
                RiClauseDTO dto = new RiClauseDTO();

                dto.setRisn(((BigDecimal)item[0]).longValue());
                dto.setBusinessUnit((String)item[1]);
                dto.setClauseCode((String)item[2]);
                dto.setClauseDesc((String)item[3]);
                if(item[4] != null){
                    dto.setClauseMtsn(((BigDecimal)item[4]).longValue());
                }
                dto.setAttachmentGrp(((BigDecimal)item[5]).longValue());
                dto.setOrigBusinessUnit((String)item[6]);
                dto.setRiReceiverClausePk(((BigDecimal)item[7]).longValue());

                response.add(dto);
            }
        }

        return response;
    }

    public RiTime saveRiTime(Session session, RiTime riTime) throws Exception {
        if(riTime.getEndDateTime() == null) {
            riTime.setEndDateTime(dateUtils.getCurrentUTCDate());
        }
        session.save(riTime);
        return riTime;
    }

    public int deleteHardRiTime(Session session, Long risn, String businessUnit) {
        return deleteHardFromTableByRisnAndBU(session, "RI_TIME", risn, businessUnit);
    }

    public int deleteHardRiReceiverClause(Session session, Long risn, String businessUnit) {
        return deleteHardFromTableByRisnAndBU(session, "RI_RECEIVER_CLAUSE", risn, businessUnit);
    }

    public int deleteHardFromTableByRisnAndBU(Session session, String tableName, Long risn, String businessUnit) {
        StringBuilder sql = new StringBuilder(128);
        sql.append("DELETE FROM ").append(tableName).append("\n");
        sql.append("WHERE BUSINESS_UNIT = :busUnit \n");
        sql.append("  AND RISN = :risn ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("risn", risn);
        query.setParameter("busUnit", businessUnit);

        int result = query.executeUpdate();
        return result;
    }

    @Transactional
    public RiSubTierAssociation getRiSubTierAssociation(long riRecordPk, String businessUnit, String subTierSupplierName, String subTierSupplierNumber) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "subTierName", subTierSupplierName));
        conditions.add(new QueryCondition(ConditionType.EQ, "riRecordPk", riRecordPk));
        conditions.add(new QueryCondition(ConditionType.EQ, "subTierNumber", subTierSupplierNumber));

        RiSubTierAssociation riSubTierAssociation = querySingle(session, RiSubTierAssociation.class, conditions);
        if(isNull(riSubTierAssociation)){
            return null;
        }
        return riSubTierAssociation;
    }

    @Transactional
    public RiCriteria getRiCriteriaRecord(long critRev, long critSn, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "critRev", critRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "critSn", critSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        RiCriteria response = querySingle(RiCriteria.class, conditions);
        return response;
    }

    @Transactional
    public RiCommCrit getRiCommCriteriaRecord(String critCode, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        RiCommCrit response = querySingle(RiCommCrit.class, conditions);
        return response;
    }

    @Transactional
    public RiCommCrit getRiCriteriaRecord(String critCode, long critRev, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "critRev", critRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        RiCommCrit response = querySingle(RiCommCrit.class, conditions);
        return response;
    }

    @Transactional
    public RiNumCustDataCalcHist getLatestRiNumCustomDataCalcHist(long riNumResultFk) {
        Session session = sessionFactory.getCurrentSession();
        return getLatestRiNumCustomDataCalcHist(session, riNumResultFk);
    }

    public RiNumCustDataCalcHist getLatestRiNumCustomDataCalcHist(Session session, long riNumResultFk) {
        long maxRevision = getMaxRiNumCustomRevision(session, riNumResultFk);

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "riNumResultFk", riNumResultFk));
        conditions.add(new QueryCondition(ConditionType.EQ, "revision", maxRevision));
        RiNumCustDataCalcHist response = querySingle(session, RiNumCustDataCalcHist.class, conditions);
        return response;
    }

    public long getMaxRiNumCustomRevision(Session session, long riNumResultFk) {
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT MAX(REVISION) AS MAXREV FROM RI_NUM_CUST_DATA_CALC_HIST WHERE RI_NUM_RESULT_FK = :riNumResultFk ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addScalar("MAXREV", StandardBasicTypes.LONG);
        query.setParameter("riNumResultFk", riNumResultFk);
        Long max = (Long)query.uniqueResult();
        return isNull(max) ? 0 : max.longValue();
    }

    @Transactional
    public RiNumCustDataCalcHist saveRiNumCustomDataCalcHist(RiNumCustDataCalcHist riNumCustDataCalcHist, String customDataCalc) {
        Session session = sessionFactory.getCurrentSession();
        Clob clob = session.getLobHelper().createClob(customDataCalc);
        riNumCustDataCalcHist.setCustomDataCalc(clob);
        boolean success = saveOrUpdate(riNumCustDataCalcHist);
        if(success) {
            return riNumCustDataCalcHist;
        } else {
            return null;
        }
    }

    @Transactional
    public List<RiSubTierAssociation> getRiSubTierAssociationList(long riRecordPk, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "riRecordPk", riRecordPk));
        List<RiSubTierAssociation> response = queryList(RiSubTierAssociation.class, conditions, session);
        return response;
    }

    @Transactional
    public void saveNewRiSubTierAssociation(List <RiSubTierAssociation> toSave, List <RiSubTierAssociation> toDelete, List<RiSubTierAssoAudit> riSubTierAssoAuditList) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            for(Object object : toDelete) {
                session.delete(object);
            }
            for (Object object: toSave) {
                session.saveOrUpdate(object);
            }
            for(RiSubTierAssociation item: toSave) {
                RiSubTierAssoAudit riSubTierAssoAudit = new RiSubTierAssoAudit();
                copyProperties(item, riSubTierAssoAudit);
                riSubTierAssoAuditList.add(riSubTierAssoAudit);
            }
            for(Object object : riSubTierAssoAuditList){
                session.save(object);
            }
            tx.commit();
        } catch (Exception e) {
            tx.rollback();
            throw e;
        } finally {
            session.close();
        }
    }

    @Transactional
    public RiSubTierAssociation getRiSubTierAssociationRecord(long riRecordPk, String businessUnit, String subTierSupplierName, String subTierSupplierNumber){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "riRecordPk", riRecordPk));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "subTierSupplierName", subTierSupplierName));
        conditions.add(new QueryCondition(ConditionType.EQ, "subTierSupplierNumber", subTierSupplierNumber));
        RiSubTierAssociation response = querySingle(RiSubTierAssociation.class, conditions);
        return response;
    }

    @Transactional
    public  List<RiTransactDTO> getRiTransactList(String receiverNum, String lotCode, List<String> buList) {
        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT RI_TRANSACT.RECEIVER_NUM, \n");
        sql.append("RI_TRANSACT.PART_NUMBER, \n");
        sql.append("RI_TRANSACT.BEGINNING_SN, \n");
        sql.append("RI_TRANSACT.ENDING_SN, \n");
        sql.append("RI_TRANSACT.ACTION, \n");
        sql.append("RI_TRANSACT.R_STATUS, \n");  // 5
        sql.append("RI_TRANSACT.WHO_RESP, \n");
        sql.append("RI_TRANSACT.QTY_SN, \n");
        sql.append("RI_TRANSACT.RI_NCSN, \n");
        sql.append("RI_TRANSACT.DATE_TRANSACT, \n");
        sql.append("RI_TRANSACT.RI_TRANSACT_SN, \n");  // 10
        sql.append("RI_TRANSACT.BUSINESS_UNIT, \n");
        sql.append("RI_TRANSACT.SUPPLIER_SN, \n");
        sql.append("RI_TRANSACT.USED_IN_RECEIPT, \n");
        sql.append("RI_TRANSACT.UID_CONFIRMED, \n");
        sql.append("RI_TRANSACT.DATE_CONFIRMED, \n");  // 15
        sql.append("RI_TRANSACT.WHO_CONFIRMED, \n");
        sql.append("RI_TRANSACT.STORED_UID, \n");
        sql.append("RI_TRANSACT.DATE_CODE, \n");
        sql.append("RI_TRANSACT.LOT_CODE, \n");
        sql.append("RI_TRANSACT.HEAT_CODE, \n");  // 20
        sql.append("RI_TRANSACT.TRACE_CODE, \n");
        sql.append("RI_TRANSACT.RAW_UID, \n");
        sql.append("RI_TRANSACT.CONCATENATED_UID, \n");
        sql.append("RI_TRANSACT.HOST_SERIAL_LOT_SUB_KEY, \n");
        sql.append("RI_TRANSACT.HOST_TRANS_QTY, \n");  // 25
        sql.append("RI_TRANSACT.REVISION, \n");
        sql.append("RI_TRANSACT.MOD_LINK_TRANSACT_SN, \n");
        sql.append("RI_TRANSACT.SITE_CODE, \n");
        sql.append("RI_TRANSACT.ARD_NUMBER, \n");
        sql.append("RI_TRANSACT.MANUFACTURER, \n");  // 30
        sql.append("RI_TRANSACT.SYSTEM_LOT, \n");
        sql.append("RI_TRANSACT.HOST_ORDER_NUMBER, \n");
        sql.append("RI_TRANSACT.RI_TRANSACT_PK, \n");
        sql.append("RI_TRANSACT.SHELF_LIFE_EXPIRE, \n");
        sql.append("G_MANUFACTURER.MANUFACTURER_DESC, \n");  // 35
        sql.append("NONCONFORM.NCNUMBER, \n");
        sql.append("(SELECT\n");
        sql.append("    CASE\n");
        sql.append("      WHEN COUNT (*) = 0\n");
        sql.append("      THEN 'F'\n");
        sql.append("      ELSE 'T'\n");
        sql.append("    END\n");
        sql.append("  FROM SN_UPPER_LEVEL\n");
        sql.append("  WHERE (UL_PART_NUMBER = RI_TRANSACT.PART_NUMBER)\n");
        sql.append("  AND ((RI_TRANSACT.BEGINNING_SN is null AND (UL_SERIAL_NUMBER is null or UL_SERIAL_NUMBER = '')) OR UL_SERIAL_NUMBER = RI_TRANSACT.BEGINNING_SN)\n");
        sql.append("  AND ((RI_TRANSACT.DATE_CODE is null AND (UL_DATE_CODE is null or UL_DATE_CODE = '')) OR UL_DATE_CODE = RI_TRANSACT.DATE_CODE)\n");
        sql.append("  AND ((RI_TRANSACT.LOT_CODE is null AND (UL_LOT_CODE is null or UL_LOT_CODE = '')) OR UL_LOT_CODE = RI_TRANSACT.LOT_CODE)\n");
        sql.append("  AND ((RI_TRANSACT.HEAT_CODE is null AND (UL_HEAT_CODE is null or UL_HEAT_CODE = '')) OR UL_HEAT_CODE = RI_TRANSACT.HEAT_CODE)\n");
        sql.append("  AND ((RI_TRANSACT.TRACE_CODE is null AND (UL_TRACE_CODE is null or UL_TRACE_CODE = '')) OR UL_TRACE_CODE = RI_TRANSACT.TRACE_CODE)\n");
        sql.append("  AND (RI_TRANSACT.RECEIVER_NUM = UL_RECEIVER_NUMBER) \n");
        sql.append("  AND (BUSINESS_UNIT    = RI_TRANSACT.BUSINESS_UNIT)\n");
        sql.append("  AND (R_STATUS         = 'A')\n");
        sql.append(") AS CONFIG_CREATED,\n");
        sql.append("RI_TRANSACT.INVENTORY_ITEM_NUMBER,\n");
        sql.append((" NONCONFORM.NC_STATUS, \n"));
        sql.append(" RI_TRANSACT.CUSTOM1, \n");
        sql.append(" RI_TRANSACT.CUSTOM2, \n");
        sql.append(" RI_TRANSACT.CUSTOM3 \n");
        sql.append("FROM RI_TRANSACT \n");
        sql.append("LEFT JOIN G_MANUFACTURER ON G_MANUFACTURER.MANUFACTURER = RI_TRANSACT.MANUFACTURER AND G_MANUFACTURER.BUSINESS_UNIT IN ( :buList ) \n");
        sql.append("LEFT JOIN NONCONFORM ON NONCONFORM.NCSN = RI_TRANSACT.RI_NCSN AND NONCONFORM.BUSINESS_UNIT = RI_TRANSACT.BUSINESS_UNIT \n");
        sql.append("WHERE RI_TRANSACT.BUSINESS_UNIT = :businessUnit \n");
        sql.append("  AND RI_TRANSACT.RECEIVER_NUM = :receiveNum \n");
        sql.append("  AND RI_TRANSACT.R_STATUS = 'A' \n");
//        if(lotCode != null) {
//            sql.append(" AND RI_TRANSACT.LOT_CODE IS NULL ");
//        } else {
//            sql.append(" AND RI_TRANSACT.LOT_CODE = :lotCode ");
//        }
        sql.append("ORDER BY BEGINNING_SN ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("buList", buList);
        query.setParameter("receiveNum", receiverNum);
        query.setParameter("businessUnit", buList.get(0));
//        if(lotCode != null) {
//            query.setParameter("lotCode", lotCode);
//        }
        List<Object[]> queryResponse = query.list();

        List<RiTransactDTO> result = new ArrayList<>();

        for(Object[] item : queryResponse) {
            RiTransactDTO dto = new RiTransactDTO();

            dto.setReceiverNum((String)item[0]);
            dto.setPartNumber((String)item[1]);
            dto.setBeginningSn((String)item[2]);
            dto.setEndingSn((String)item[3]);
            dto.setAction((String)item[4]);
            dto.setRStatus((String)item[5]);
            dto.setWhoResp((String)item[6]);
            if(item[7] != null) {
                dto.setQtySn((BigDecimal)item[7]);
            }
            if(item[8] != null) {
                dto.setRiNcsn(((BigDecimal)item[8]).longValue());
            }
            if(item[9] != null) {
                dto.setDateTransact((Date)item[9]);
            }
            if(item[10] != null) {
                dto.setRiTransactSn(((BigDecimal)item[10]).longValue());
            }
            dto.setBusinessUnit((String)item[11]);
            dto.setSupplierSn((String)item[12]);
            dto.setUsedInReceipt((String)item[13]);
            dto.setUidConfirmed((String)item[14]);
            if(item[15] != null) {
                dto.setDateConfirmed((Date)item[15]);
            }
            dto.setWhoConfirmed((String)item[16]);
            dto.setStoredUid((String)item[17]);
            dto.setDateCode((String)item[18]);
            dto.setLotCode((String)item[19]);
            dto.setHeatCode((String)item[20]);
            dto.setTraceCode((String)item[21]);
            dto.setRawUid((String)item[22]);
            dto.setConcatenatedUid((String)item[23]);
            if(item[24] != null) {
                dto.setHostSerialLotSubKey(((BigDecimal)item[24]).longValue());
            }
            if(item[25] != null) {
                dto.setHostTransQty((BigDecimal)item[25]);
            }
            if(item[26] != null) {
                dto.setRevision(((BigDecimal)item[26]).longValue());
            }
            if(item[27] != null) {
                dto.setModLinkTransactSn(((BigDecimal)item[27]).longValue());
            }
            dto.setSiteCode((String)item[28]);
            dto.setArdNumber((String)item[29]);
            dto.setManufacturer((String)item[30]);
            dto.setSystemLot((String)item[31]);
            dto.setHostOrderNumber((String)item[32]);
            if(item[33] != null) {
                dto.setRiTransactPk(((BigDecimal)item[33]).longValue());
            }
            if(item[34] != null) {
                dto.setShelfLifeExpire((Date)item[34]);
            }
            dto.setManufacturerDesc((String)item[35]);
            dto.setNcnumber((String)item[36]);
            dto.setConfigCreated(!isNull(item[37]) ? item[37].toString() : null);
            dto.setInventoryItemNumber((String)item[38]);
            dto.setNcStatus((String)item[39]);
            dto.setCustom1((String) item[40]);
            dto.setCustom2((String) item[41]);
            dto.setCustom3((String) item[42]);
            result.add(dto);
        }

        return result;
    }

    @Transactional
    public RiRecord getRiRecordByPk(long riRecordPk){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "riRecordPk", riRecordPk));
        return querySingle(RiRecord.class, conditions);
    }

    public RiRecord getRiRecordByPk(Session session, long riRecordPk) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiRecord> criteria = builder.createQuery(RiRecord.class);
        Root<RiRecord> root = criteria.from(RiRecord.class);

        final List<Predicate> predicates = new ArrayList<>(1);

        predicates.add(builder.equal(root.get("riRecordPk"), riRecordPk));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        RiRecord result = null;
        List<RiRecord> rlist = session.createQuery(criteria).getResultList();
        if (!rlist.isEmpty()) {
            result = rlist.get(0);
        }

        return result;
    }

    @Transactional
    public  List<RiReportToolNumberDTO> getToolNumberList(Long risn, List<String> buList) {
        StringBuilder sql = new StringBuilder(1024);

        sql.append("SELECT DISTINCT RI_RESULT_TOOL_USAGE.CRIT_CODE, \n");
        sql.append("	   RI_CRITERIA.CRIT_DESC, \n");
        sql.append("	   RI_COMM_CRIT.CRIT_DESC CRITDESC, \n");
        sql.append("	   RI_RESULT_TOOL_USAGE.TOOL_NUM, \n");
        sql.append("	   GT_MASTER.TOOL_NUM_DESC, \n");
        sql.append("	   RI_RESULT_TOOL_USAGE.DATE_USED, \n");
        sql.append("	   AC_IDS.FIRSTNAME, \n");
        sql.append("	   AC_IDS.LASTNAME, \n");
        sql.append("	   GT_MASTER.LAST_CAL_DATE, \n");
        sql.append("	   GT_MASTER.CAL_DUE_DATE, \n");
        sql.append("	   GT_CAL_RECORD.GTSN \n");
        sql.append("FROM RI_RESULT_TOOL_USAGE \n");
        sql.append("LEFT JOIN AC_IDS ON ( \n");
        sql.append("	RI_RESULT_TOOL_USAGE.LOGINID = AC_IDS.LOGINID) \n");
        sql.append("LEFT JOIN GT_MASTER ON ( \n");
        sql.append("	RI_RESULT_TOOL_USAGE.TOOL_NUM = GT_MASTER.TOOL_NUM AND \n");
        sql.append("	RI_RESULT_TOOL_USAGE.BUSINESS_UNIT = GT_MASTER.BUSINESS_UNIT) \n");
        sql.append("LEFT JOIN GT_CAL_RECORD ON ( \n");
        sql.append("	GT_CAL_RECORD.CAL_COMPLETE = 'T' AND \n");
        sql.append("	RI_RESULT_TOOL_USAGE.TOOL_NUM = GT_CAL_RECORD.TOOL_NUM AND \n");
        sql.append("	RI_RESULT_TOOL_USAGE.BUSINESS_UNIT = GT_CAL_RECORD.BUSINESS_UNIT) \n");
        sql.append("LEFT JOIN RI_CRITERIA ON ( \n");
        sql.append("	RI_RESULT_TOOL_USAGE.CRIT_SN = RI_CRITERIA.CRIT_SN AND \n");
        sql.append("	RI_RESULT_TOOL_USAGE.CRIT_CODE = RI_CRITERIA.CRIT_CODE AND \n");
        sql.append("	RI_RESULT_TOOL_USAGE.BUSINESS_UNIT = RI_CRITERIA.BUSINESS_UNIT AND \n");
        sql.append("	RI_CRITERIA.CRIT_REV = ( \n");
        sql.append("		SELECT MAX(RI_CRITERIA.CRIT_REV) \n");
        sql.append("		FROM RI_CRITERIA \n");
        sql.append("		WHERE \n");
        sql.append("			 (RI_RESULT_TOOL_USAGE.CRIT_SN = RI_CRITERIA.CRIT_SN AND \n");
        sql.append("			  RI_RESULT_TOOL_USAGE.CRIT_CODE = RI_CRITERIA.CRIT_CODE AND \n");
        sql.append("		 	  RI_RESULT_TOOL_USAGE.BUSINESS_UNIT = RI_CRITERIA.BUSINESS_UNIT))) \n");
        sql.append("LEFT JOIN RI_COMM_CRIT ON \n");
        sql.append("	(RI_RESULT_TOOL_USAGE.CRIT_CODE = RI_COMM_CRIT.CRIT_CODE AND \n");
        sql.append("	RI_RESULT_TOOL_USAGE.BUSINESS_UNIT = RI_COMM_CRIT.BUSINESS_UNIT) \n");
        sql.append("WHERE RI_RESULT_TOOL_USAGE.BUSINESS_UNIT in (:buList) \n");
        sql.append("	AND RI_RESULT_TOOL_USAGE.RISN = :risn \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("buList", buList);
        query.setParameter("risn", risn);

        List<Object[]> queryResponse = query.list();

        List<RiReportToolNumberDTO> result = new ArrayList<>();

        queryResponse.stream().map((item) -> new RiReportToolNumberDTO(item)).forEachOrdered((riTool) -> {
            result.add(riTool);
        });

        return result;
    }

    @Transactional
    public boolean hasRecordsInRange(String busUnit, String partNum, String partRev, String supplier, String site, String mfg, Date refDate) {
        Session session = sessionFactory.getCurrentSession();
        return hasRecordsInRange(session, busUnit, partNum, partRev, supplier, site, mfg, refDate);
    }

    public boolean hasRecordsInRange(Session session, String busUnit, String partNum, String partRev, String supplier, String site, String mfg, Date refDate) {

        StringBuilder sql = new StringBuilder(256);
        sql.append("SELECT COUNT(1) \n");
        sql.append("FROM RI_RECORD \n");
        sql.append("WHERE BUSINESS_UNIT = :busUnit \n");
        sql.append("AND INSP_STATUS = 'C' \n");
        if (StringUtils.isNotBlank(partNum)) {
            sql.append("AND PART_NUMBER = :partNum \n");
        }
        if (StringUtils.isNotBlank(partRev)) {
            sql.append("AND PART_REVISION = :partRev \n");
        }
        if (StringUtils.isNotBlank(supplier)) {
            sql.append("AND SUPPLIER = :supplier \n");
        }
        if (StringUtils.isNotBlank(site)) {
            sql.append("AND SITE_CODE = :site \n");
        }
        if (StringUtils.isNotBlank(mfg)) {
            sql.append("AND MANUFACTURER = :mfg \n");
        }
        sql.append("AND DATE_COMPLETED >= :refDate \n");

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("busUnit", busUnit);
        query.setParameter("refDate", refDate);
        if (StringUtils.isNotBlank(partNum)) {
            query.setParameter("partNum", partNum);
        }
        if (StringUtils.isNotBlank(partRev)) {
            query.setParameter("partRev", partRev);
        }
        if (StringUtils.isNotBlank(supplier)) {
            query.setParameter("supplier", supplier);
        }
        if (StringUtils.isNotBlank(site)) {
            query.setParameter("site", site);
        }
        if (StringUtils.isNotBlank(mfg)) {
            query.setParameter("mfg", mfg);
        }

        long result = ((Number) query.uniqueResult()).longValue();
        boolean res = result > 0 ? true : false;
        return res;
    }

    @Transactional
    public List<RiRecord> getRiRecordPerPriorityChange(String partNumber, String wdsProject, String poNumber, Long lineNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        if(!isNullorEmpty(partNumber)){
            conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        }
        if(!isNullorEmpty(wdsProject)){
            conditions.add(new QueryCondition(ConditionType.EQ, "wdsProject", wdsProject));
        }
        if(!isNullorEmpty(poNumber)){
            conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", poNumber));
        }
        if(lineNumber != null && lineNumber != 0){
            conditions.add(new QueryCondition(ConditionType.EQ, "lineNumber", lineNumber));
        }
        conditions.add(new QueryCondition(ConditionType.NE, "inspStatus", "C"));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        List<RiRecord> response = queryList(RiRecord.class, conditions, session);
        return response;
    }

    @Transactional
    public List<RiPriority> getRiPriorityList(String poNumber, Long lineNumber, String project, String partNumber, List<String> businessUnits) {
        Date now = dateUtils.getCurrentUTCDate();
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT PO_NUMBER, LINE_NUMBER, PART_NUMBER, PROJECT, INSP_PRIORITY FROM RI_PRIORITY ");
        sql.append(" WHERE ((1=1 \n");
        if (!isNullorEmpty(poNumber)) {
            sql.append("AND PO_NUMBER = :poNumber  \n");
        }
        if (!isNull(lineNumber)) {
            sql.append("AND LINE_NUMBER = :lineNumber \n");
        }
        sql.append(")");
        if (!isNullorEmpty(project)) {
            sql.append("OR (PROJECT = :project) \n");
        }
        if (!isNullorEmpty(partNumber)) {
            sql.append(" OR (PART_NUMBER = :partNumber) ");
        }
        sql.append(") \n");
        sql.append(" AND CLEAR_DATE > :now \n");
        sql.append(" AND BUSINESS_UNIT IN :businessUnitList \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        if (!isNullorEmpty(poNumber)) {
            query.setParameter("poNumber", poNumber);
        }
        if (!isNull(lineNumber)) {
            query.setParameter("lineNumber", lineNumber);
        }
        if (!isNullorEmpty(project)) {
            query.setParameter("project", project);
        }
        if (!isNullorEmpty(partNumber)) {
            query.setParameter("partNumber", partNumber);
        }

        query.setParameter("now", now);
        query.setParameterList("businessUnitList", businessUnits);
        List<Object[]> queryResult = query.list();
        List<RiPriority> response = new ArrayList<>();
        for(Object[] record : queryResult) {
            RiPriority riPriority = new RiPriority();
            riPriority.setPoNumber((String) record[0]);
            riPriority.setLineNumber(record[1] == null ? null :((BigDecimal)record[1]).longValue());
            riPriority.setPartNumber((String)record[2]);
            riPriority.setProject((String)record[3]);
            riPriority.setInspPriority((String)record[4]);
            response.add(riPriority);
        }
        return response;
    }

    @Transactional
    public List<RiPwadmin> getRiPwadmin(String loginId, String businessUnit) {

        StringBuilder sql = new StringBuilder(2048);

        sql.append("select RI_PWADMIN.* from RI_PWADMIN where BUSINESS_UNIT = :BUSINESS_UNIT and SECURITY_GROUP in ");
        sql.append(" (select SECURITY_GROUP from AC_ID_SECGRP_REL where LOGINID = :LOGINID and BUSINESS_UNIT = :BUSINESS_UNIT)");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(RiPwadmin.class);

        query.setParameter("LOGINID", loginId);
        query.setParameter("BUSINESS_UNIT", businessUnit);

        List<RiPwadmin> pwadmins = query.list();

        return pwadmins;
    }

    @Transactional
    public List<as9102DTO> getAs9102InitialData(RiFaiReportRequestDTO req, List<String> buList) {
        String buTimeZoneInfo = businessUnitDAO.getBuTimeZone(req.getBusinessUnit());

        StringBuilder sql = new StringBuilder(2048);
        sql.append("select fr.part_number,  \n");
        sql.append("prt.part_desc,  \n");
        sql.append("fr.SERIAL_NUM,  \n");
        sql.append("fr.risn,  \n");
        sql.append("fr.PART_REVISION,  \n");
        sql.append("rec.DRAWING_NUMBER,  \n");   // 5
        sql.append("rec.DRAWING_REV,  \n");
        sql.append("rec.ADDITIONAL_CHANGES,  \n");
        sql.append("rec.MFG_PROCESS_REF,  \n");
        sql.append("fr.FAI_ORG_CODE,  \n");
        sql.append("fr.PO_NUMBER,  \n");   // 10
        sql.append("fr.part_type,  \n");
        sql.append("fr.fai_type,  \n");
        sql.append("fr.reason,  \n");
        sql.append("fr.FAI_COMPLETE, \n");
        sql.append("fr.completed_by,  \n");   // 15
        sql.append("usr1.firstname,  \n");
        sql.append("usr1.lastname,  \n");
        sql.append("fr.DATE_COMPLETED,  \n");
        sql.append("fr.REVIEWED_BY,  \n");
        sql.append("usr2.firstname firstname2,  \n");   // 20
        sql.append("usr2.lastname lastname2,  \n");
        sql.append("fr.REVIEW_DATE, \n");
        sql.append("fr.BUSINESS_UNIT, \n");
        sql.append("fr.RI_FIRST_ARTICLE_ID, \n");
        sql.append("fr.REVISION, \n");   // 25
        sql.append("fr.ORIGINATING_BUSINESS_UNIT, \n");
        sql.append("rec.WORK_ORDER, \n");
        sql.append("fr.FAI_SCOPE_MTSN \n");
        sql.append("from ri_first_article fr \n");
        sql.append("inner join ri_record rec on rec.risn = fr.risn and rec.BUSINESS_UNIT = fr.ORIGINATING_BUSINESS_UNIT \n");
        sql.append("left join g_item_master prt on prt.part_number = fr.part_number and prt.BUSINESS_UNIT in ( :buList ) \n");
        sql.append("left join ac_ids usr1 on usr1.LOGINID = fr.COMPLETED_BY \n");
        sql.append("left join ac_ids usr2 on usr2.LOGINID = fr.REVIEWED_BY \n");
        sql.append("where fr.business_unit = :busUnit \n");
        if (req.getRisn() != null && req.getRisn() > 0) {
            sql.append("and fr.risn = :risn \n");
        }
        if (StringUtils.isNotBlank(req.getReceiverNum())) {
            sql.append("and rec.RECEIVER_NUM like :receiverNum \n");
        }
        if (StringUtils.isNotBlank(req.getPartNumber())) {
            sql.append("and fr.part_number like :partNumber \n");
        }
        if (StringUtils.isNotBlank(req.getPartRevision())) {
            sql.append("and fr.part_revision like :partRev \n");
        }
        if (req.getFirstDateFrom() != null) {
            sql.append("and fr.first_date >= :from \n");
        }
        if (req.getFirstDateTo() != null) {
            sql.append("and fr.first_date < :to \n");
        }
        if (StringUtils.isNotBlank(req.getSerialNum())) {
            sql.append("and fr.serial_num like :serial \n");
        }
        if (StringUtils.isNotBlank(req.getReviewedBy())) {
            sql.append("and fr.reviewed_by like :reviewby \n");
        }
        if (StringUtils.isNotBlank(req.getManufacturer())) {
            sql.append("and fr.manufacturer like :manufacturer \n");
        }
        if (StringUtils.isNotBlank(req.getvNumber())) {
            sql.append("and fr.v_number like :vNumber \n");
        }
        if (StringUtils.isNotBlank(req.getSiteCode())) {
            sql.append("and fr.site_code like :siteCode \n");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter( "busUnit", req.getBusinessUnit() );

        SimpleDateFormat sdf = new SimpleDateFormat("MM/dd/yyyy");

        query.setParameterList( "buList", buList );
        if (req.getRisn() != null && req.getRisn() > 0) {
            query.setParameter( "risn", req.getRisn() );
        }
        if (StringUtils.isNotBlank(req.getPartNumber())) {
            query.setParameter( "partNumber", req.getPartNumber());
        }

        if (StringUtils.isNotBlank((req.getReceiverNum()))) {
            query.setParameter("receiverNum", req.getReceiverNum());
        }
        if (StringUtils.isNotBlank((req.getPartRevision()))) {
            query.setParameter("partRev", req.getPartRevision());
        }
        if (req.getFirstDateFrom() != null) {
            query.setParameter("from", req.getFirstDateFrom());
        }
        if (req.getFirstDateTo() != null) {
            Calendar cal = Calendar.getInstance();
            cal.setTime(req.getFirstDateTo());
            cal.add(Calendar.DATE, 1); //minus number would decrement the days
            Date toDate = cal.getTime();
            query.setParameter("to", toDate);
        }
        if (StringUtils.isNotBlank(req.getSerialNum())) {
            query.setParameter("serial", req.getSerialNum());
        }
        if (StringUtils.isNotBlank(req.getReviewedBy())) {
            query.setParameter("reviewby", req.getReviewedBy());
        }
        if (StringUtils.isNotBlank(req.getManufacturer())) {
            query.setParameter("manufacturer", req.getManufacturer());
        }
        if (StringUtils.isNotBlank(req.getvNumber())) {
            query.setParameter("vNumber", req.getvNumber());
        }
        if (StringUtils.isNotBlank(req.getSiteCode())) {
            query.setParameter("siteCode", req.getSiteCode());
        }

        List<as9102DTO> resultList = new ArrayList<>();

        List<Object[]> queryResult = query.list();
        if (queryResult != null && !queryResult.isEmpty()) {
            for (Object[] item : queryResult) {
                as9102DTO dto = new as9102DTO();

                dto.setPartNumber((String) item[0]);
                dto.setPartDesc((String) item[1]);
                dto.setSerialNum((String) item[2]);
                dto.setSn( item[3].toString() );
                dto.setPartRevision((String) item[4]);
                dto.setDrawingNumber((String) item[5]);
                dto.setDrawingRev((String) item[6]);
                dto.setAdditionalChanges((String) item[7]);
                dto.setMfgProcessRef((String) item[8]);
                dto.setvNumber((String) item[9]);
                dto.setPoNumber((String) item[10]);
                String ptype = (String) item[11];
                if ("D".equals(ptype)) {
                    dto.setDetailFAI("X");
                    dto.setAssemblyFAI(" ");
                } else {
                    dto.setDetailFAI(" ");
                    dto.setAssemblyFAI("X");
                }
                String ftype = (String) item[12];
                if ("F".equals(ftype)) {
                    dto.setFullFAI("X");
                    dto.setPartialFAI(" ");
                } else {
                    dto.setFullFAI(" ");
                    dto.setPartialFAI("X");
                }
                dto.setReason((String) item[13]);
                String complete = (String) item[14];
                if ("T".equals(complete)) {
                    dto.setCompleteFAI("X");
                    dto.setIncompleteFAI(" ");
                } else {
                    dto.setCompleteFAI(" ");
                    dto.setIncompleteFAI("X");
                }
                dto.setCompletedBy((String) item[15]);
                String name = StringHelper.getConcatenatedString((String) item[16], (String) item[17]);
                if (StringUtils.isNotBlank(name)) {
                    dto.setCompletedByName(name);
                }
                if (item[18] != null) {
                    dto.setCompletedByDate(sdf.format(dateUtils.convertToBuTimeZone((Date) item[18], buTimeZoneInfo)));
                }
                dto.setReviewedBy((String) item[19]);
                name = StringHelper.getConcatenatedString((String) item[20], (String) item[21]);
                if (StringUtils.isNotBlank(name)) {
                    dto.setReviewedByName(name);
                }
                if (item[22] != null) {
                    dto.setReviewedByDate(sdf.format(dateUtils.convertToBuTimeZone((Date) item[22], buTimeZoneInfo)));
                }
                dto.setBusinessUnit((String) item[23]);
                dto.setName(item[23].toString() + item[24].toString() + "-" + item[25].toString());
                dto.setOriginatingBusinessUnit((String) item[26]);
                dto.setWorkOrder((String) item[27]);
                dto.setFaiScopeMtsn(item[28] != null? ( (BigDecimal) item[28] ).longValueExact(): 0l);
                resultList.add(dto);
            }
        }

        return resultList;
    }

    @Transactional
    public List<RiResult> getRiResultList (String busUnit, long risn ) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiResult> criteria = builder.createQuery(RiResult.class);
        Root<RiResult> root = criteria.from(RiResult.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("risn"), risn));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.select(root).orderBy(
                builder.asc(root.get("critGroupOrder")),
                builder.asc(root.get("critCodeOrder"))
        );
        List<RiResult> list = session.createQuery(criteria).getResultList();

        return list;
    }

    @Transactional
    public List<RiResultToolUsage> getRiResultToolUsageList(long risn, String busUnit) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiResultToolUsage> criteria = builder.createQuery(RiResultToolUsage.class);
        Root<RiResultToolUsage> root = criteria.from(RiResultToolUsage.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("risn"), risn));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.select(root).orderBy(
                builder.asc(root.get("riResultToolUsagePk"))
        );
        List<RiResultToolUsage> list = session.createQuery(criteria).getResultList();

        return list;
    }

    @Transactional
    public RiCriteria getRiCriteria(long critSn, long critRev, String busUnit) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiCriteria> criteria = builder.createQuery(RiCriteria.class);
        Root<RiCriteria> root = criteria.from(RiCriteria.class);

        final List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("critSn"), critSn));
        predicates.add(builder.equal(root.get("critRev"), critRev));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.select(root).orderBy(
                builder.desc(root.get("riCriteriaPk"))
        );

        RiCriteria result = null;
        List<RiCriteria> list = session.createQuery(criteria).getResultList();
        if (!list.isEmpty()) {
            result = list.get(0);
        }
        return result;
    }

    @Transactional
    public List<RiNumResult> getRiNumResultByCrit (long risn, String busUnit, String critCode, long critSn, String critType) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiNumResult> criteria = builder.createQuery(RiNumResult.class);
        Root<RiNumResult> root = criteria.from(RiNumResult.class);

        final List<Predicate> predicates = new ArrayList<>(5);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("risn"), risn));
        predicates.add(builder.equal(root.get("critCode"), critCode));
        if (critSn > 0) {
            predicates.add(builder.equal(root.get("critSn"), critSn));
        }
        if (StringUtils.isNotBlank(critType)) {
            predicates.add(builder.equal(root.get("critType"), critType));
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.select(root).orderBy(
                builder.asc(root.get("riResultToolUsagePk"))
        );

        List<RiNumResult> list = session.createQuery(criteria).getResultList();

        return list;
    }

    @Transactional
    public void updateReceiverRelatedTablesForCombinedReceiver(String tableName, String receiptNum, String receiverNum, String businessUnit, String poNumber, Long lineNumber) {
        Session session = null;
        Transaction tx = null;
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" UPDATE  ").append(tableName);
        sql.append(" SET RECEIVER_NUM = :receiverNum ");
        sql.append(" WHERE RECEIVER_NUM IN (SELECT RECEIVER_NUM FROM RI_RECORD WHERE BUSINESS_UNIT = :businessUnit AND PO_NUMBER = :poNumber AND LINE_NUMBER = :lineNumber AND INSP_STATUS = 'W' AND RECEIVER_NUM LIKE :receiptNum )");
        sql.append(" AND BUSINESS_UNIT = :businessUnit ");
        try{
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("receiverNum", receiverNum);
            query.setParameter("receiptNum", receiptNum + "-%");
            query.setParameter("poNumber", poNumber);
            query.setParameter("lineNumber", lineNumber);
            query.setParameter("businessUnit", businessUnit);
            query.executeUpdate();
            tx.commit();
        }catch(Exception ex){
            if(tx != null){
                tx.rollback();
            }
            throw ex;
        }
        finally{
            if(session != null) {
                session.close();
            }
        }
    }

    @Transactional
    public RiRecord getRiRecordByReceiverNumber(String receiverNumber, List<String> businessunitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "receiverNum", receiverNumber));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessunitList));
        return querySingle(RiRecord.class, conditions);
    }

    @Transactional
    public List<RiSetup> getLatestRiSetupList(List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 200 );
        sb.append( " SELECT A.* " );
        sb.append( " FROM RI_SETUP A" );
        sb.append( " WHERE A.RISETUP_SN = " );
        sb.append( " (SELECT MAX(B.RISETUP_SN) " );
        sb.append( "  FROM RI_SETUP B" );
        sb.append( "  WHERE (A.BUSINESS_UNIT = B.BUSINESS_UNIT)) " );
        sb.append( " and A.BUSINESS_UNIT in ( :buList )" );

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( RiSetup.class );
        query.setParameterList( "buList", businessUnitList );

        List<RiSetup> riSetupList = query.list();
        return riSetupList;
    }

    public Long getExpectedRiNumResultCount(List<String> buList, Long risn, String inspOrigin) {
        Session session = sessionFactory.getCurrentSession();
        String riCommCritTable = "RI_COMM_CRIT_HIST";
        String resultTable = "S".equals(inspOrigin) ? "RI_SRC_RESULT" : "RI_RESULT";
        String snField = "S".equals(inspOrigin) ? "SRCSN" : "RISN";

        StringBuilder sql = new StringBuilder(1024);
        sql.append( " SELECT COUNT(*) \n" );
        sql.append("FROM " + resultTable + " RES \n");
        joinPortionOfGetCritariaListSQL(sql, riCommCritTable, snField);

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("busUnit", buList.get(0));
        query.setParameterList("buList", buList);
        query.setParameter("risn", risn);

        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            return ((BigDecimal) query.uniqueResult()).longValue();
        } else {
            return ((Integer) query.uniqueResult()).longValue();
        }
    }

    private void joinPortionOfGetCritariaListSQL(StringBuilder sql, String riCommCritTable, String snField) {
        sql.append("LEFT JOIN RI_NUM_RESULT ON RI_NUM_RESULT.RISN = RES." + snField + " \n");
        sql.append("    AND RI_NUM_RESULT.BUSINESS_UNIT = RES.BUSINESS_UNIT \n");
        sql.append("    AND RI_NUM_RESULT.CRIT_CODE = RES.CRIT_CODE AND RI_NUM_RESULT.R_STATUS = 'A' \n");
        sql.append("    AND RI_NUM_RESULT.CRIT_SN = RES.CRIT_SN \n");
        sql.append("LEFT JOIN RI_CRITERIA ON RI_CRITERIA.CRIT_SN = RES.CRIT_SN AND RI_CRITERIA.CRIT_REV = RES.CRIT_REV \n");
        sql.append("    AND RI_CRITERIA.BUSINESS_UNIT = RES.ORIGINATING_BUSINESS_UNIT \n");
        sql.append("LEFT JOIN G_ITEM_MASTER ON G_ITEM_MASTER.PART_NUMBER = RI_CRITERIA.COMPONENT_PART_NUMBER \n");
        sql.append("    AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :buList ) \n");
        sql.append("LEFT JOIN " + riCommCritTable + " ON " + riCommCritTable + ".CRIT_CODE = RES.CRIT_CODE \n");
        sql.append("    AND " + riCommCritTable + ".CRIT_REV = RES.CRIT_REV \n");
        sql.append("    AND " + riCommCritTable + ".BUSINESS_UNIT = RES.ORIGINATING_BUSINESS_UNIT \n");
        sql.append("LEFT JOIN NONCONFORM ON NONCONFORM.NCSN = RES.CHILD_NCSN \n");
        sql.append("    AND NONCONFORM.BUSINESS_UNIT = RES.BUSINESS_UNIT \n");
        sql.append("WHERE RES.BUSINESS_UNIT = :busUnit \n");
        sql.append("AND RES." + snField + " = :risn \n");

    }

    @Transactional
    public List<RiRecord> getRiRecords(List<String> buList, String receiverNum, String partNumber) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "receiverNum", receiverNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
        if (!isNullorEmpty(partNumber)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        }
        return queryList(RiRecord.class, conditions);
    }
}
