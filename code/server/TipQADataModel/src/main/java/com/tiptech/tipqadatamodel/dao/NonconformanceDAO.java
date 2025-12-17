// LINT_TAG 6AF06A3EC8E6381A8C148100AF7C0E8A3F35FDDE1A58CE55E81C7B083969817F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.IpRecord;
import com.tiptech.tipqadatamodel.domain.IpTransact;
import com.tiptech.tipqadatamodel.domain.NcAging;
import com.tiptech.tipqadatamodel.domain.NcAppr;
import com.tiptech.tipqadatamodel.domain.NcApprovals;
import com.tiptech.tipqadatamodel.domain.NcCustomData;
import com.tiptech.tipqadatamodel.domain.NcDispManager;
import com.tiptech.tipqadatamodel.domain.NcDispManagerHist;
import com.tiptech.tipqadatamodel.domain.NcHoldRel;
import com.tiptech.tipqadatamodel.domain.NcHoldRelHist;
import com.tiptech.tipqadatamodel.domain.NcMultipleReceivers;
import com.tiptech.tipqadatamodel.domain.NcMultipleWorkOrders;
import com.tiptech.tipqadatamodel.domain.NcProLog;
import com.tiptech.tipqadatamodel.domain.NcProcessReport;
import com.tiptech.tipqadatamodel.domain.NcProgramToLogin;
import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.domain.NcSerialCls;
import com.tiptech.tipqadatamodel.domain.NcSerialCreate;
import com.tiptech.tipqadatamodel.domain.NcSerialDisp;
import com.tiptech.tipqadatamodel.domain.NcSerialList;
import com.tiptech.tipqadatamodel.domain.NcSerialMaster;
import com.tiptech.tipqadatamodel.domain.NcTaskCode;
import com.tiptech.tipqadatamodel.domain.NcTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.Ncline;
import com.tiptech.tipqadatamodel.domain.NclineC;
import com.tiptech.tipqadatamodel.domain.NclineCHist;
import com.tiptech.tipqadatamodel.domain.NclineCls;
import com.tiptech.tipqadatamodel.domain.NclineClsHist;
import com.tiptech.tipqadatamodel.domain.NclineD;
import com.tiptech.tipqadatamodel.domain.NclineDHist;
import com.tiptech.tipqadatamodel.domain.NclineHist;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.NonconformHist;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiSerial;
import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.domain.RiTransactHist;
import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.domain.SnTransHistAudit;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CAdataForNcToCaReport;
import com.tiptech.tipqadatamodel.dto.CaDataByNcNumber;
import com.tiptech.tipqadatamodel.dto.FindFormNCRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindFormTaskCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.LinkedNcDTO;
import com.tiptech.tipqadatamodel.dto.NCDailyActivityLogRequestDTO;
import com.tiptech.tipqadatamodel.dto.NCLetterDTO;
import com.tiptech.tipqadatamodel.dto.NCToCHRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcAgingRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcAgingSubGroupDTO;
import com.tiptech.tipqadatamodel.dto.NcApprovalResultDTO;
import com.tiptech.tipqadatamodel.dto.NcApprovalResultListDTO;
import com.tiptech.tipqadatamodel.dto.NcAssocWorkOrder;
import com.tiptech.tipqadatamodel.dto.NcHistoryReportPrintDTO;
import com.tiptech.tipqadatamodel.dto.NcHistoryReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcKeyDataDTO;
import com.tiptech.tipqadatamodel.dto.NcKeyDataUpdateDTO;
import com.tiptech.tipqadatamodel.dto.NcLineDDTO;
import com.tiptech.tipqadatamodel.dto.NcListingReportPrintDTO;
import com.tiptech.tipqadatamodel.dto.NcListingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcMutipleReceiversResponseDTO;
import com.tiptech.tipqadatamodel.dto.NcParetoDTO;
import com.tiptech.tipqadatamodel.dto.NcParetoListDTO;
import com.tiptech.tipqadatamodel.dto.NcParetoRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcToCaRelDataSourceDTO;
import com.tiptech.tipqadatamodel.dto.NcToCaReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcToChRelationDTO;
import com.tiptech.tipqadatamodel.dto.NcTraceableHistObj;
import com.tiptech.tipqadatamodel.dto.NcWorkflowHoldSerialsDTO;
import com.tiptech.tipqadatamodel.dto.NcagingGroupDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderSpecificRouterDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderSpecificRouterRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPOLineDTO;
import com.tiptech.tipqadatamodel.enums.RecordStatus;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;
import java.lang.reflect.InvocationTargetException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.sql.SQLException;
import java.util.List;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;
import static org.apache.commons.beanutils.BeanUtils.copyProperties;

/**
 *
 * @author lgh
 */
@Repository(value = "NonconformanceDAO")
@Transactional
public class NonconformanceDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(NonconformanceDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private UserDAO userDAO;

    @Autowired
    private UtilDAO utilDAO;
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private ProjectAccess projectAccess;

    @Autowired
    private RiSerialsDAO riSerialsDAO;

    @Autowired
    private InterfaceDAO interfaceDAO;


    //lgh - 12/3/2015: This query is specific to the portal. Please implement a general nonconformance request as a separate method
    
    public List<Nonconform> getPortalNonconformances(PortalRequestDTO portalRequest, List<String> allowedTypes) throws Exception {
        //Base query:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT distinct n.* "
        //                    + " n.NC_TYPE, "
        //                    + " n.NC_PN, "
        //                    + " n.NC_DATE_CREAT, "
        //                    + " n.NC_DATE_CLS, "
        //                    + " n.NC_STATUS, "
        //                    + " n.NC_PROGRAMCODE, "
        //                    + " n.NC_SUMMARY, "
        //                    + " n.BUSINESS_UNIT, "
        //                    + " n.NC_LOCATION, "
        //                    + " n.SITE_CODE "
        );
        sql.append(" FROM NONCONFORM n ");
        sql.append(" LEFT JOIN NC_TYPE_HIST ON n.NC_TYPE = NC_TYPE_HIST.TYPE_CODE ");
        sql.append(" AND n.NC_TYPE_REV = NC_TYPE_HIST.TYPE_REV  ");
        sql.append(" AND n.BUSINESS_UNIT = NC_TYPE_HIST.BUSINESS_UNIT ");
        sql.append(" LEFT JOIN NCLINE_C ON n.NCSN = NCLINE_C.NCSN ");
        sql.append(" AND n.BUSINESS_UNIT = NCLINE_C.BUSINESS_UNIT ");
        sql.append(" LEFT JOIN NCLINE_D ON n.NCSN = NCLINE_D.NCSN ");
        sql.append(" AND n.BUSINESS_UNIT = NCLINE_D.BUSINESS_UNIT ");
        sql.append(" WHERE (n.BUSINESS_UNIT = :BUSINESS_UNIT) ");

        //Now we append additional filters based on session information:
        if(portalRequest.getCustomer() != null) {
            sql.append(" AND (n.CUSTOMER_NUMBER = :CUST_NUM) ");
        }

        if(portalRequest.getSupplier() != null) {
            sql.append(" AND (n.NC_SUPPLIER = :SUPPLIER) ");

            if(portalRequest.getActivateSupplierBySiteCode() && portalRequest.getSiteCode() != null) {
                sql.append(" AND (n.SITE_CODE = :SITE_CODE) ");
            }

            sql.append(" AND (n.NC_WHO_RESP = :LOGIN_ID ");
            sql.append(" OR NC_TYPE_HIST.ALLOW_PORTAL_VIEW_WO_CAUSE = 'T' ");
            sql.append(" OR (NC_TYPE_HIST.TYPE_SR_RATE = 'T' ");
            sql.append(" AND NC_TYPE_HIST.SR_CAUSE_CODE_USED_FROM_TAB = 'C' ");
            sql.append(" AND NCLINE_C.CA_CODE ");
            sql.append(" IN (SELECT CAUSE_CODE ");
            sql.append(" FROM G_CAUSE_CODES ");
            sql.append(" WHERE ALLOW_PORTAL_VIEW = 'T' ");
            sql.append(" OR CHARGE_V = 'T')) ");
            sql.append(" OR (NC_TYPE_HIST.TYPE_SR_RATE = 'T' ");
            sql.append(" AND NC_TYPE_HIST.SR_CAUSE_CODE_USED_FROM_TAB = 'D' ");
            sql.append(" AND NCLINE_D.CAUSE_CODE ");
            sql.append(" IN (SELECT CAUSE_CODE ");
            sql.append(" FROM G_CAUSE_CODES ");
            sql.append(" WHERE ALLOW_PORTAL_VIEW = 'T' ");
            sql.append(" OR CHARGE_V = 'T')) ");
            sql.append(" OR (NC_TYPE_HIST.TYPE_SR_RATE = 'F' ");
            sql.append(" AND (NCLINE_D.CAUSE_CODE ");
            sql.append(" IN (Select CAUSE_CODE ");
            sql.append(" FROM G_CAUSE_CODES ");
            sql.append(" WHERE ALLOW_PORTAL_VIEW = 'T' ");
            sql.append(" OR CHARGE_V = 'T')) ");
            sql.append(" OR (NCLINE_C.CA_CODE ");
            sql.append(" IN (SELECT CAUSE_CODE ");
            sql.append(" FROM G_CAUSE_CODES ");
            sql.append(" WHERE ALLOW_PORTAL_VIEW = 'T' ");
            sql.append(" OR CHARGE_V = 'T')))) ");
        }

        if(allowedTypes != null && !allowedTypes.isEmpty()) {
            sql.append(" AND (n.NC_TYPE in (:NC_TYPES)) ");
        } else {
            sql.append(" AND (n.NC_TYPE = '999') ");
        }

        switch(portalRequest.getRecordStatus()) {
            case Open:
                sql.append(" AND (NOT(n.NC_STATUS IN ('CLS','VD'))) ");
                break;
            case ClosedInLast365:
                sql.append(" AND (n.NC_STATUS = 'CLS') AND (n.NC_DATE_CLS >= :DATE) ");
                break;
            case All:
                sql.append(" AND (NOT n.NC_STATUS = 'VD') ");
                break;
            default://Do nothing.
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.addEntity(Nonconform.class);

        //Set up the sql bindings:
        query.setParameter("BUSINESS_UNIT", portalRequest.getBusinessUnit());

        if(portalRequest.getCustomer() != null) {
            query.setParameter("CUST_NUM", portalRequest.getCustomer());
        }

        if(portalRequest.getSupplier() != null) {
            query.setParameter("SUPPLIER", portalRequest.getSupplier());
            query.setParameter("LOGIN_ID", portalRequest.getLoginId());

            if(portalRequest.getActivateSupplierBySiteCode() && portalRequest.getSiteCode() != null) {
                query.setParameter("SITE_CODE", portalRequest.getSiteCode());
            }
        }

        if(allowedTypes != null && !allowedTypes.isEmpty()) {
            query.setParameterList("NC_TYPES", allowedTypes);
        }

        if(portalRequest.getRecordStatus() == RecordStatus.ClosedInLast365) {
            Calendar calendar = Calendar.getInstance(); // this would default to now
            calendar.add(Calendar.DAY_OF_YEAR, -365);
            query.setParameter("DATE", calendar.getTime());
        }

        List nonconform = query.list();
        return nonconform;
//        List<Nonconform> results = query.list();
//        List<PortalNonconformanceResponseDTO> nonconformances = new ArrayList(results.size());
//        for (Nonconform nonconformance: results){
//            PortalNonconformanceResponseDTO response = new PortalNonconformanceResponseDTO();
//            response.setSiteCode(nonconformance.getSiteCode());
//            response.setBusinessUnit(nonconformance.getBusinessUnit());
//            response.setNcNumber(nonconformance.getNcnumber());
//            response.setNcStatus(nonconformance.getNcStatus());
//            response.setNcPn(nonconformance.getNcPn());
//            response.setNcDateCreat(nonconformance.getNcDateCreat());
//            response.setNcDateCls(nonconformance.getNcDateCls());
//            response.setNcSummary(nonconformance.getNcSummary());
//            response.setNcLocation(nonconformance.getNcLocation());
//            response.setNcProgramCode(nonconformance.getNcProgramcode());
//
//            nonconformances.add(response);
//        }
//
//        return nonconformances;
    }


    public Nonconform getNonconformance(String ncnumber, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncnumber", ncnumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(Nonconform.class, conditions);
    }

    public List<Nonconform> getNonconformanceList(String workOrder, String operationCode, Long stepOrder, Long stepOrderSub, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        if(!isNullorEmpty(operationCode)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        }
        if(!isNull(stepOrder)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", stepOrder));
        }
        if(!isNull(stepOrderSub)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "stepOrderSub", stepOrderSub));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(Nonconform.class, conditions);
    }

    
    public Nonconform getNonconformance(long ncsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Nonconform ncRecord = this.getNonconformance(session, ncsn, businessUnit);
        return ncRecord;
    }
    
    public List<Nonconform> getNonconformance(List<Long> ncsnList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.IN, "ncsn", ncsnList));
        return queryList(Nonconform.class, conditions);
    }
    
    public List<Nonconform> getNonconformance(Session session, List<Long> ncsnList, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT NONCONFORM.* FROM NONCONFORM  \n");
        sql.append(" WHERE BUSINESS_UNIT IN (:businessUnitList) \n");
        sql.append(" AND ( \n");
        sql.append(getInClause("ncsn", ncsnList));
        sql.append(") \n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(Nonconform.class);
        query.setParameter("businessUnitList", businessUnitList);
        List<Nonconform> nonconformList = query.list();
        return nonconformList;
    }
    
    public Nonconform getNonconformance(Session session, long ncsn, String businessUnit) {
        if(session == null){
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(session, Nonconform.class, conditions);
    }
    public Nonconform getNonconformanceNative(long ncsn, String businessUnit, String loginId) {
        Session session = sessionFactory.getCurrentSession();
        Nonconform ncRecord = this.getNonconformanceNative(session, ncsn, businessUnit, loginId);
        return ncRecord;
    }

    public Nonconform getNonconformanceNative(Session session, long ncsn, String businessUnit, String loginId) {
        if(session == null){
            session = sessionFactory.getCurrentSession();
        }
        StringBuilder sql = new StringBuilder(2048);
        sql.append(
                " SELECT NONCONFORM.* FROM NONCONFORM  " +
                        " WHERE NCSN = :ncsn  AND BUSINESS_UNIT = :businessUnit "
        );
        String cond = projectAccess.createProjectSQL("NONCONFORM.NC_PROJECT", loginId, businessUnit, true);
        sql.append(cond);
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(Nonconform.class);
        query.setParameter("ncsn", ncsn);
        query.setParameter("businessUnit", businessUnit);
        Nonconform ncRecord = (Nonconform)query.uniqueResult();
        return ncRecord;
    }

    public long saveNonconformance(Nonconform aNonconformance) throws IllegalAccessException, InvocationTargetException {
        long ncsn = writeNonconformance(aNonconformance, true);
        return ncsn;
    }

    public void updateNonconformance(Nonconform aNonconformance) throws IllegalAccessException, InvocationTargetException {
        writeNonconformance(aNonconformance, false);
    }

    private long writeNonconformance(Nonconform aNonconformance, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        ZNextId zNextIdNonconform = null;

        if(isNewRecord) {
            zNextIdNonconform = getNext("NONCONFORM", aNonconformance.getBusinessUnit(), "NCSN");
            aNonconformance.setNcsn(zNextIdNonconform.getNextId());

            String ncNumber = aNonconformance.getNcType() + getPaddedNcsn(aNonconformance.getNcsn());
            aNonconformance.setNcnumber(ncNumber);
        }

        NonconformHist ncHist = new NonconformHist();

        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            if (isNewRecord) {
                session.save(aNonconformance);
            } else {
                session.update(aNonconformance);
            }

            BeanUtils.copyProperties(aNonconformance, ncHist); //lgh: copying after main table save
            session.save(ncHist);

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }

        return aNonconformance.getNcsn();
    }
    
    public long writeNonconformance(Session session, Nonconform aNonconformance, boolean isNewRecord) throws Exception {
        ZNextId zNextIdNonconform = null;

        if(isNewRecord) {
            zNextIdNonconform = getNext("NONCONFORM", aNonconformance.getBusinessUnit(), "NCSN");
            aNonconformance.setNcsn(zNextIdNonconform.getNextId());

            String ncNumber = aNonconformance.getNcType() + getPaddedNcsn(aNonconformance.getNcsn());
            aNonconformance.setNcnumber(ncNumber);
        }

        if (isNewRecord) {
            session.save(aNonconformance);
        } else {
            session.update(aNonconformance);
        }

        NonconformHist ncHist = new NonconformHist();
        
        BeanUtils.copyProperties(aNonconformance, ncHist); //lgh: copying after main table save
        session.save(ncHist);

        return aNonconformance.getNcsn();
    }
    
    public List<Ncline> getNclines(long ncsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getNclines(session, ncsn, businessUnit);
    }
    
    public List<Ncline> getNclines(Session session, long ncsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "ncLetter"));
        return queryList( Ncline.class, conditions, orders, session);
    }

    
    public Ncline getNcline(long ncsn, String aLetter, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", aLetter));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        return querySingle( Ncline.class, conditions);
    }
    
    public List<Ncline> getNclineForCa(String canumber, long ncsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "canumber", canumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList( Ncline.class, conditions);
    }

    public void saveNcLine(Ncline anNcline, String lineText, String investigationText) throws IllegalAccessException, InvocationTargetException {
        writeNcLine(anNcline, lineText, investigationText, true);
    }

    public void updateNcLine(Ncline anNcline, String lineText, String investigationText) throws IllegalAccessException, InvocationTargetException {
        writeNcLine(anNcline, lineText, investigationText, false);
    }

    private void writeNcLine(Ncline anNcline, String lineText, String investigationText, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        NclineHist nclineHist = new NclineHist();

        try {
            long tempMtsn;
            long mtsn;

            tempMtsn = (anNcline.getNclineMtsn() == null) ? 0 : anNcline.getNclineMtsn();
            if("T".equals(anNcline.getIsTextRevised())) {
                mtsn = memosDAO.updateMemo("NC", lineText, anNcline.getBusinessUnit(), 0L);
            } else {
                mtsn = tempMtsn;
            }
            anNcline.setNclineMtsn(mtsn);

            tempMtsn = (anNcline.getInvestigationMtsn() == null) ? 0 : anNcline.getInvestigationMtsn();
            if("T".equals(anNcline.getIsInvestTextRevised())) {
                mtsn = memosDAO.updateMemo("NC", investigationText, anNcline.getBusinessUnit(), 0L);
            } else {
                mtsn = tempMtsn;
            }
            anNcline.setInvestigationMtsn(mtsn);

            if(isNewRecord) {
                session.save(anNcline);
            } else {
                session.update(anNcline);
            }

            BeanUtils.copyProperties(anNcline, nclineHist);
            session.save(nclineHist);

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    public void saveNcLine(Ncline anNcline) throws IllegalAccessException, InvocationTargetException {
        writeNcLine(anNcline, true);
    }

    public void updateNcLine(Ncline anNcline) throws IllegalAccessException, InvocationTargetException {
        writeNcLine(anNcline, false);
    }

    private void writeNcLine(Ncline anNcline, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        NclineHist nclineHist = new NclineHist();

        try {
            if(isNewRecord) {
                session.save(anNcline);
            } else {
                session.update(anNcline);
            }

            BeanUtils.copyProperties(anNcline, nclineHist);
            session.save(nclineHist);

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    public void writeNcLine(Session session, Ncline ncline, boolean isNew) throws Exception {
        if(isNew) {
                session.save(ncline);
            } else {
                session.update(ncline);
            }
        
            NclineHist nclineHist = new NclineHist();

            BeanUtils.copyProperties(ncline, nclineHist);
            session.save(nclineHist);

    }

    //JPC 4/5/16 ID#32239 Delete NC Letter and related serial create records.
    public void deleteNcLetter(Ncline ncl) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        NclineHist nclineHist = new NclineHist();

        try {
            //Delete child ncSerialCreate records
            NativeQuery query = session.createNativeQuery("delete from Nc_Serial_Create where ncsn = :ncsn and nc_Letter = :ncLetter and business_Unit = :businessUnit");
            query.setParameter("ncsn", ncl.getNcsn());
            query.setParameter("ncLetter", ncl.getNcLetter());
            query.setParameter("businessUnit", ncl.getBusinessUnit());
            query.executeUpdate();

            //Delete custom data for the letter
            NativeQuery nquery = session.createNativeQuery("DELETE FROM NC_CUSTOM_DATA WHERE NCSN = :ncsn AND NC_LETTER = :letter AND BUSINESS_UNIT = :bu");
            nquery.setParameter("ncsn", ncl.getNcsn());
            nquery.setParameter("letter", ncl.getNcLetter());
            nquery.setParameter("bu", ncl.getBusinessUnit());
            nquery.executeUpdate();

            //delete any matching letters from ca step
            NclineC lineC = getNclineCaCo(ncl.getNcsn(), ncl.getBusinessUnit(), ncl.getNcLetter());
            if (lineC != null) {
                deleteNclineC(session, lineC);
            }

            logger.error("nclineHist Delete: " + ncl.getNcsn() + " Stack Trace: " + Arrays.toString(Thread.currentThread().getStackTrace()));

            session.delete(ncl);
            //JPC 4/8/16 ID#32239 mark letter as deleted in audit trail.
            BeanUtils.copyProperties(ncl, nclineHist);
            nclineHist.setNdate(utilDAO.getCurrentUTCDate());
            nclineHist.setIsLetterDeleted("T");
            nclineHist.setRevision(ncl.getRevision() + 1);
            session.save(nclineHist);

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    public NclineC getNclineCaCo(long ncsn, String businessUnit, String ncLetter) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", ncLetter));
        return querySingle( NclineC.class, conditions);
    }

    public List<NclineC> getNclinesCaCo(long ncsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getNclinesCaCo(session, ncsn, businessUnit);
    }
    
    public List<NclineC> getNclinesCaCo(Session session, long ncsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList( NclineC.class, conditions, session);
    }
    
    public long getMaxNclineCaCoRevision(long ncsn, String businessUnit, String ncLetter) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", ncLetter));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "revision"));

        List<NclineCHist> nclineCaCoHistRecords = queryList( NclineCHist.class, conditions, orders);
        long maxRevision = 0;
        if(nclineCaCoHistRecords.size() > 0) {
            maxRevision = nclineCaCoHistRecords.get(0).getRevision();
        }
        return maxRevision;
    }

    public void saveNcLineCaCo(NclineC anNclineC) throws IllegalAccessException, InvocationTargetException {
        writeNcLineCaCo(anNclineC); //, true);
    }

    public void updateNcLineCaCo(NclineC anNclineC) throws IllegalAccessException, InvocationTargetException {
        writeNcLineCaCo(anNclineC); //, false);
    }

    private void writeNcLineCaCo(NclineC anNclineC) throws IllegalAccessException, InvocationTargetException {
//    private void writeNcLineCaCo(NclineC anNclineC, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            NclineCHist ncLineCHist = new NclineCHist();
            NclineC oldNclineC = getNclineCaCo(anNclineC.getNcsn(), anNclineC.getBusinessUnit(), anNclineC.getNcLetter());
            if(oldNclineC != null) {
                anNclineC.setNclineCPk(oldNclineC.getNclineCPk());
            }
            anNclineC.setRevision(getMaxNclineCaCoRevision(anNclineC.getNcsn(), anNclineC.getBusinessUnit(), anNclineC.getNcLetter()) + 1);
            BeanUtils.copyProperties(anNclineC, ncLineCHist);
            session.saveOrUpdate(anNclineC);
//            if(isNewRecord){
//                session.save(anNclineC);
//            }
//            else{
//                session.updateRelation(anNclineC);
//            }
            session.save(ncLineCHist);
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

    public void writeNcLineCaCo(Session session, NclineC ncl) {
        session.saveOrUpdate(ncl);
        NclineCHist ncLineCHist = new NclineCHist();
        BeanUtils.copyProperties(ncl, ncLineCHist);
        session.save(ncLineCHist);
    }

    public NclineD getNclineD(long ncsn, String businessUnit, String ncLetter, long lineNumber) {
        Session session = sessionFactory.getCurrentSession();
        return getNclineD(session, ncsn, businessUnit, ncLetter, lineNumber);
    }
    
    public NclineD getNclineD(Session session, long ncsn, String businessUnit, String ncLetter, long lineNumber) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", ncLetter));
        conditions.add(new QueryCondition(ConditionType.EQ, "lineNumber", lineNumber));
        return querySingle( session, NclineD.class, conditions);
    }
    
    public List<NclineD> getNclinesD(long ncsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getNclinesD(session, ncsn, businessUnit, null);
    }

    public List<NclineD> getNclineDReportable(long ncsn, String businessUnit, String ncLetter, String customerReportable) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", ncLetter));
        conditions.add(new QueryCondition(ConditionType.EQ, "customerReportable", customerReportable));
        return queryList( NclineD.class, conditions);
    }

    public boolean getNcLineCountForTcReport(long ncsn, String businessUnit, String sn, String lotCode, String dateCode, String heatCode) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT COUNT(nnd.NCSN)   \n");
        sql.append(" FROM NCLINE_D nnd, nc_serial_master nsm, NC_SERIAL_DISP nsd  \n");
        sql.append(" WHERE nnd.business_unit = :BUSINESS_UNIT   \n");
        sql.append(" AND nnd.business_unit = nsm.business_unit  \n");
        sql.append(" AND  nnd.ncsn = nsd.ncsn   \n");
        sql.append(" AND nnd.business_unit = nsd.business_unit   \n");
        sql.append(" AND  nnd.ncsn = nsm.ncsn  \n");
        if(!StringHelper.isNullorEmpty(sn)) {
            sql.append(" AND nsm.sn = :SN  \n");
        }
        if(!StringHelper.isNullorEmpty(lotCode)) {
            sql.append(" AND nsm.LOT_CODE  = :LOT_CODE  \n");
        }
        if(!StringHelper.isNullorEmpty(dateCode)) {
            sql.append(" AND nsm.DATE_CODE = :DATE_CODE  \n");
        }
        if(!StringHelper.isNullorEmpty(heatCode)) {
            sql.append(" AND nsm.HEAT_CODE = :HEAT_CODE  \n");
        }
        sql.append(" AND nnd.ncsn = :NCSN  \n");
        sql.append(" AND nsm.NC_TRANSACT_SN = nsd.NC_TRANSACT_SN  \n");
        sql.append(" AND nsd.NC_LETTER = nnd.NC_LETTER   \n");
        sql.append(" AND nnd.CUSTOMER_REPORTABLE = 'T' \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("NCSN", ncsn);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        if(!StringHelper.isNullorEmpty(sn)) {
            query.setParameter("SN", sn);
        }
        if(!StringHelper.isNullorEmpty(lotCode)) {
            query.setParameter("LOT_CODE", lotCode);
        }
        Object result = (Number)query.uniqueResult();
        long count = Long.parseLong(result.toString());


        return count > 0 ? true : false;
    }

    public List<NclineD> getNclinesD(Session session, long ncsn, String businessUnit, String ncLetter) {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if(!StringHelper.isNullorEmpty(ncLetter)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", ncLetter));
        }

        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "ncLetter"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "lineNumber"));
        return queryList( NclineD.class, conditions, orders, session);
    }

    public List<NcLineDDTO> getNclinesViewLetterList(long ncsn, String businessUnit, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT ");
        sql.append("	NCLINE.NC_LETTER, ");
        sql.append("	NCLINE.LINE_QTY AS LINE_QTY_A, ");
        sql.append("	NCLINE.CAUSE_CODE AS CAUSE_CODE_A, ");
        sql.append("	NCLINE.DISPOSITION AS DISPOSITION_A, ");
        sql.append("	NCLINE.DEFECT_CODE, ");
        sql.append("	NCLINE.DEFECT_QTY, ");
        sql.append("	NCLINE.DEFECT_LOCATION, ");
        sql.append("	NCLINE.COMPLAINT_CODE, ");
        sql.append("	NCLINE.PROCESS_CODE, ");
        sql.append("	NCLINE.NCLINE_MTSN, ");
        sql.append("	NCLINE.ATTACHMENT_GRP AS ATTACHMENT_GRP_A, ");
        sql.append("	NCLINE_C.CORR_CODE, ");
        sql.append("	NCLINE_C.CA_CODE, ");
        sql.append("	NCLINE_D.LINE_NUMBER, ");
        sql.append("	NCLINE_D.CAUSE_CODE AS CAUSE_CODE_B, ");
        sql.append("	NCLINE_D.DISPOSITION AS DISPOSITION_B, ");
        sql.append("	NCLINE_D.LINE_QTY AS LINE_QTY_B, ");
        sql.append("	NCLINE_D.COST_OF_QUALITY, ");
        sql.append("	NCLINE_D.DISP_MTSN, ");
        sql.append("	NCLINE_D.ATTACHMENT_GRP AS ATTACHMENT_GRP_B, ");
        sql.append("	NCLINE_CLS.PHYSICAL_QTY ");
        sql.append("FROM ");
        sql.append("	NCLINE ");
        sql.append("LEFT JOIN NCLINE_C ON ");
        sql.append("	( NCLINE.NCSN = NCLINE_C.NCSN ) ");
        sql.append("	AND ( NCLINE.NC_LETTER = NCLINE_C.NC_LETTER ) ");
        sql.append("	AND ( NCLINE.BUSINESS_UNIT = NCLINE_C.BUSINESS_UNIT ) ");
        sql.append("LEFT JOIN NCLINE_D ON ");
        sql.append("	( NCLINE.NCSN = NCLINE_D.NCSN ) ");
        sql.append("	AND ( NCLINE.NC_LETTER = NCLINE_D.NC_LETTER ) ");
        sql.append("	AND ( NCLINE.BUSINESS_UNIT = NCLINE_D.BUSINESS_UNIT ) ");
        sql.append("LEFT JOIN NCLINE_CLS ON ");
        sql.append("	( NCLINE_D.NCSN = NCLINE_CLS.NCSN ) ");
        sql.append("	AND ( NCLINE_D.NC_LETTER = NCLINE_CLS.NC_LETTER ) ");
        sql.append("	AND ( NCLINE_D.LINE_NUMBER = NCLINE_CLS.LINE_NUMBER ) ");
        sql.append("	AND ( NCLINE_D.BUSINESS_UNIT = NCLINE_CLS.BUSINESS_UNIT ) ");
        sql.append("WHERE ");
        sql.append("	( NCLINE.NCSN = :NCSN ) ");
        sql.append("	AND ( NCLINE.BUSINESS_UNIT = :BUSINESS_UNIT ) ");
        sql.append("ORDER BY NCLINE.NC_LETTER_ORD");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("NCSN", ncsn);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        List<Object[]> qlist = query.list();
        ArrayList<NcLineDDTO> nclineDRecords = new ArrayList<>();
        for (Object item[] : qlist) {
            NcLineDDTO obj = new NcLineDDTO();
            // NCLINE
            obj.setNcLetter((String) item[0]);
            obj.setDiscLineQty((BigDecimal) item[1]);
            obj.setDiscCauseCode((String) item[2]);
            obj.setDiscDisposition((String) item[3]);
            obj.setDefectCode((String) item[4]);
            obj.setDefectQty((BigDecimal) item[5]);
            obj.setDefectLocation((String) item[6]);
            obj.setComplaintCode((String) item[7]);
            obj.setProcessCode((String) item[8]);
            obj.setNclineMtsn(item[9] == null ? null : ((Number) item[9]).longValue());
            obj.setDiscAttachmentGrp(item[10] == null ? 0 : ((Number) item[10]).longValue());
            // NCLINE_C
            obj.setCorrCode((String) item[11]);
            obj.setCaCode((String) item[12]);
            // NCLINE_D
            obj.setLineNumber(item[13] == null ? null : ((Number) item[13]).longValue());
            obj.setDispCauseCode((String) item[14]);
            obj.setDispDisposition((String) item[15]);
            obj.setDispLineQty((BigDecimal) item[16]);
            obj.setCostOfQuality((BigDecimal) item[17]);
            obj.setDispMtsn(item[18] == null ? null : ((Number) item[18]).longValue());
            obj.setDispAttachmentGrp(item[19] == null ? 0 : ((Number) item[19]).longValue());
            // NCLINE_CLS
            obj.setPhysicalQty((BigDecimal) item[20]);
            nclineDRecords.add(obj);
        }

        return nclineDRecords;
    }

    
    public long getMaxNclineDRevision(long ncsn, String businessUnit, String ncLetter, long lineNumber) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", ncLetter));
        conditions.add(new QueryCondition(ConditionType.EQ, "lineNumber", lineNumber));

        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "revision"));

        List<NclineDHist> nclineDHistRecords = queryList( NclineDHist.class, conditions, orders);
        long maxRevision = 0;
        if(nclineDHistRecords.size() > 0) {
            maxRevision = nclineDHistRecords.get(0).getRevision();
        }
        return maxRevision;
    }

    public void saveNcLineD(NclineD anNclineD) throws IllegalAccessException, InvocationTargetException {
        writeNcLineD(anNclineD); // , true);
    }

    public void updateNcLineD(NclineD anNclineD) throws IllegalAccessException, InvocationTargetException {
        writeNcLineD(anNclineD); //, false);
    }

    public void writeNcLineD(NclineD anNclineD) throws IllegalAccessException, InvocationTargetException {
//    private void writeNcLineD(NclineD anNclineD, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            NclineDHist ncLineDHist = new NclineDHist();
            NclineD oldNclineD = getNclineD(anNclineD.getNcsn(), anNclineD.getBusinessUnit(), anNclineD.getNcLetter(), anNclineD.getLineNumber());
            if(oldNclineD != null) {
                anNclineD.setNclineDPk(oldNclineD.getNclineDPk());
            }
            anNclineD.setRevision(getMaxNclineDRevision(anNclineD.getNcsn(), anNclineD.getBusinessUnit(), anNclineD.getNcLetter(), anNclineD.getLineNumber()) + 1);
            BeanUtils.copyProperties(anNclineD, ncLineDHist);
            session.saveOrUpdate(anNclineD);
//            if(isNewRecord){
//                session.save(anNclineD);
//            }
//            else{
//                session.updateRelation(anNclineD);
//            }
            session.save(ncLineDHist);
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
    
    public void writeNclineD(Session session, NclineD ncl) {
        session.saveOrUpdate(ncl);
        NclineDHist ncLineDHist = new NclineDHist();
        BeanUtils.copyProperties(ncl, ncLineDHist);
        session.save(ncLineDHist);
    }

    public void updateNclineD(Session session, NclineD ncl) {
        session.update(ncl);
        NclineDHist ncLineDHist = new NclineDHist();
        BeanUtils.copyProperties(ncl, ncLineDHist);
        session.save(ncLineDHist);
    }

    public void deleteNcLetterFromNclineD(NclineD ncl) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        NclineDHist nclineDHist = new NclineDHist();

        try {
            //Delete child ncSerialCreate records
            NativeQuery query = session.createNativeQuery("delete from Nc_Serial_Disp where ncsn = :ncsn and nc_Letter = :ncLetter and business_Unit = :businessUnit and line_Number =:lineNumber");
            query.setParameter("ncsn", ncl.getNcsn());
            query.setParameter("ncLetter", ncl.getNcLetter());
            query.setParameter("businessUnit", ncl.getBusinessUnit());
            query.setParameter("lineNumber", ncl.getLineNumber());
            query.executeUpdate();

            session.delete(ncl);
            //JPC 4/8/16 ID#32239 mark letter as deleted in audit trail.
            BeanUtils.copyProperties(ncl, nclineDHist);
            nclineDHist.setIsLetterDeleted("T");
            nclineDHist.setRevision(ncl.getRevision() + 1);
            session.save(nclineDHist);

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    public void deleteNcLetterFromNclineCls(NclineCls ncl) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        NclineClsHist nclineClsHist = new NclineClsHist();

        try {
            //Delete child ncSerialCreate records
            NativeQuery query = session.createNativeQuery("delete from Nc_Serial_Cls where ncsn = :ncsn and nc_Letter = :ncLetter and business_Unit = :businessUnit and line_Number =:lineNumber");
            query.setParameter("ncsn", ncl.getNcsn());
            query.setParameter("ncLetter", ncl.getNcLetter());
            query.setParameter("businessUnit", ncl.getBusinessUnit());
            query.setParameter("lineNumber", ncl.getLineNumber());
            query.executeUpdate();

            //JPC 4/8/16 ID#32239 mark letter as deleted in audit trail.
            BeanUtils.copyProperties(ncl, nclineClsHist);
            nclineClsHist.setIsLetterDeleted("T");
            nclineClsHist.setRevision(ncl.getRevision() + 1);
            session.save(nclineClsHist);

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    public NclineCls getNclineCls(long ncsn, String businessUnit, String ncLetter, long lineNumber) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", ncLetter));
        conditions.add(new QueryCondition(ConditionType.EQ, "lineNumber", lineNumber));

        return querySingle( NclineCls.class, conditions);
    }

    
    public List<NclineCls> getNclinesCls(long ncsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "ncLetter"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "lineNumber"));

        return queryList( NclineCls.class, conditions, orders);
    }
    
    public NclineCls getNclineClsByLetterA(long ncsn, String businessUnit, String ncLetter,long ncLineNumber ){
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", ncLetter));
        conditions.add(new QueryCondition(ConditionType.EQ, "lineNumber", ncLineNumber));

        return querySingle( NclineCls.class, conditions);
    }
 
    public long getMaxNclineClsRevision(long ncsn, String businessUnit, String ncLetter, long lineNumber) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", ncLetter));
        conditions.add(new QueryCondition(ConditionType.EQ, "lineNumber", lineNumber));

        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "revision"));

        List<NclineClsHist> nclineClsHistRecords = queryList( NclineClsHist.class, conditions, orders);
        long maxRevision = 0;
        if(nclineClsHistRecords.size() > 0) {
            maxRevision = nclineClsHistRecords.get(0).getRevision();
        }
        return maxRevision;
    }

    public void saveNcLineCls(NclineCls anNclineCls) throws IllegalAccessException, InvocationTargetException {
        writeNcLineCls(anNclineCls); //, true);
    }

    public void updateNcLineCls(NclineCls anNclineCls) throws IllegalAccessException, InvocationTargetException {
        writeNcLineCls(anNclineCls); //, false);
    }

    private void writeNcLineCls(NclineCls anNclineCls) throws IllegalAccessException, InvocationTargetException {
//    private void writeNcLineCls(NclineCls anNclineCls, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            NclineClsHist ncLineClsHist = new NclineClsHist();
            NclineCls oldNclineCls = getNclineCls(anNclineCls.getNcsn(), anNclineCls.getBusinessUnit(), anNclineCls.getNcLetter(), anNclineCls.getLineNumber());
            if(oldNclineCls != null) {
                anNclineCls.setNclineClsPk(oldNclineCls.getNclineClsPk());
            }
            anNclineCls.setRevision(getMaxNclineClsRevision(anNclineCls.getNcsn(), anNclineCls.getBusinessUnit(), anNclineCls.getNcLetter(), anNclineCls.getLineNumber()) + 1);
            BeanUtils.copyProperties(anNclineCls, ncLineClsHist);
            session.saveOrUpdate(anNclineCls);
//            if(isNewRecord){
//                session.save(anNclineCls);
//            }
//            else{
//                session.updateRelation(anNclineCls);
//            }
            session.save(ncLineClsHist);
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

    public List<NcSerialMaster> getNcSerialMasters(long ncsn, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getNcSerialMasters(session, ncsn, aBusinessUnit);
    }
    
    public List<NcSerialMaster> getNcSerialMasters(Session session, long ncsn, String aBusinessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aBusinessUnit));
        return queryList(NcSerialMaster.class, conditions, session);
    }

    
    public long getNcSerialMasterCount(long ncsn, String aBusinessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aBusinessUnit));

        List<NcSerialMaster> record = queryList(NcSerialMaster.class, conditions);
        return record.size();
    }

    public BigDecimal getNcSerialMasterQty(long ncsn, String aBusinessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aBusinessUnit));

        List<NcSerialMaster> records = queryList(NcSerialMaster.class, conditions);
        BigDecimal qty = BigDecimal.ZERO;
        for(NcSerialMaster record : records) {
            qty = qty.add(!isNull(record.getQuantity()) ? record.getQuantity() : BigDecimal.ONE);
        }
        return qty;
    }

    public NcSerialMaster getNcSerialMaster(long ncTransactSn, String busUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getNcSerialMaster(session, ncTransactSn, busUnit);
    }
    
    public NcSerialMaster getNcSerialMaster(Session session, long ncTransactSn, String busUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncTransactSn", ncTransactSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", busUnit));
        return querySingle(session, NcSerialMaster.class, conditions);
    }

    
    public NcSerialMaster getNcSerialMaster(long anNcTransactSn, String aBusinessUnit, long ncsn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncTransactSn", anNcTransactSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aBusinessUnit));
        return querySingle(NcSerialMaster.class, conditions);
    }

    
    public NcSerialMaster getNcSerialMasterByModLinkTransactSn(long modLinkTransactSn, String aBusinessUnit, long ncsn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "modLinkTransactSn", modLinkTransactSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aBusinessUnit));
        return querySingle(NcSerialMaster.class, conditions);
    }

    
    public List<NcSerialMaster> getNcSerialMasterByWorkOrder(String workOrder, String aBusinessUnit, long ncsn) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT NC_SERIAL_MASTER.* \n");
        sql.append("FROM NC_SERIAL_MASTER \n");
        sql.append("WHERE \n");
        sql.append("    NCSN = :ncsn \n");
        sql.append("    AND BUSINESS_UNIT = :bu \n");
        sql.append("    AND SN IN ( \n");
        sql.append("        SELECT SERIALNUM \n");
        sql.append("        FROM G_SERIAL_ASSIGN \n");
        sql.append("        WHERE \n");
        sql.append("            BUSINESS_UNIT = :bu \n");
        sql.append("            AND WORK_ORDER = :wo \n");
        sql.append("        GROUP BY SERIALNUM ) \n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("bu", aBusinessUnit);
        query.setParameter("wo", workOrder);
        query.setParameter("ncsn", ncsn);
        query.addEntity(NcSerialMaster.class);

        List<NcSerialMaster> result = query.list();
        return result;
    }

    //mwi 6/7/2016 #31965
    public NcSerialMaster getNcSerialMaster(long ncsn, String serialNumber, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getNcSerialMaster(session, ncsn, serialNumber, aBusinessUnit);
    }

    public NcSerialMaster getNcSerialMaster(Session session, long ncsn, String serialNumber, String aBusinessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "sn", serialNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aBusinessUnit));

        return querySingle( session, NcSerialMaster.class, conditions);
    }

    public void saveNcSerialMaster(NcSerialMaster traceableElement) throws IllegalAccessException, InvocationTargetException {
        writeNcSerialMaster(traceableElement, true);
    }

    public void updateNcSerialMaster(NcSerialMaster traceableElement) throws IllegalAccessException, InvocationTargetException {
        writeNcSerialMaster(traceableElement, false);
    }

    private void writeNcSerialMaster(NcSerialMaster traceableElement, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        try {
            tx.setTimeout(10000);
            if(isNewRecord) {
                ZNextId transactNext = getNext("NC_SERIAL_MASTER", traceableElement.getBusinessUnit(), "NC_TRANSACT_SN");
                traceableElement.setNcTransactSn(transactNext.getNextId());

                session.save(traceableElement);
            } else {
                session.update(traceableElement);
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    public void writeNcSerialMaster(Session session, NcSerialMaster traceableElement, boolean isNewRecord) throws Exception {
        if(isNewRecord) {
            ZNextId transactNext = getNext("NC_SERIAL_MASTER", traceableElement.getBusinessUnit(), "NC_TRANSACT_SN");
            traceableElement.setNcTransactSn(transactNext.getNextId());

            session.save(traceableElement);
        } else {
            session.update(traceableElement);
        }
    }
    
    public void deleteNcSerialMaster(long ncsn, String businessUnit) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            NativeQuery query = session.createNativeQuery("delete from Nc_Serial_Master where ncsn = :ncsn and business_Unit = :businessUnit");
            query.setParameter("ncsn", ncsn);
            query.setParameter("businessUnit", businessUnit);
            query.executeUpdate();

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    
    public void deleteNcSerialMaster(NcSerialMaster ncSerialMaster) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            session.delete(ncSerialMaster);

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    public List<NcSerialCreate> getNcSerialCreates(long ncsn, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getNcSerialCreates(session, ncsn, aBusinessUnit);
    }
    
    public List<NcSerialCreate> getNcSerialCreates(Session session, long ncsn, String aBusinessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aBusinessUnit));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "ncLetter"));

        List<NcSerialCreate> records = queryList( NcSerialCreate.class, conditions, orders, session);
        if(records == null) {
            records = new ArrayList<>();
        }
        return records;
    }
    
    public List<NcSerialMaster> getNcSerialMasterFromNcSerialCreate(long ncsn, String aLetter, String businessUnit, boolean forAssigned) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcSerialMaster> criteria = builder.createQuery(NcSerialMaster.class);
        Root<NcSerialMaster> root = criteria.from(NcSerialMaster.class);
        List<Predicate> predicates = new ArrayList<>();

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<NcSerialCreate> subRoot = subquery.from(NcSerialCreate.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("businessUnit"), businessUnit));
        subPredicates.add(builder.equal(subRoot.get("ncsn"), ncsn));

        if(aLetter != null) {
            subPredicates.add(builder.equal(subRoot.get("ncLetter"), aLetter));
        }
        subquery.select(subRoot.get("ncTransactSn"))
                .where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])))
                .groupBy(subRoot.get("ncTransactSn"));

        if(forAssigned) {
            predicates.add(builder.in(root.get("ncTransactSn")).value(subquery));
        } else {
            predicates.add(builder.not(builder.in(root.get("ncTransactSn")).value(subquery)));
        }

        predicates.add(builder.equal(root.get("ncsn"), ncsn));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<NcSerialMaster> ncSerialMasterList = session.createQuery(criteria).getResultList();

        if(forAssigned && !StringHelper.isNullorEmpty(aLetter) && !isNull(ncSerialMasterList) && !ncSerialMasterList.isEmpty()){
            List<NcSerialCreate>  ncSerialCreateList = getNcSerialCreateListByLetter(ncsn, aLetter, businessUnit);
            HashMap<Long, NcSerialCreate> traceMap = new HashMap<>();
            ncSerialCreateList.forEach((ncSerialCreate) ->{
                traceMap.put(ncSerialCreate.getNcTransactSn(), ncSerialCreate);
            });
            ncSerialMasterList.forEach((ncSerialMaster) -> {
                session.detach(ncSerialMaster);
                NcSerialCreate ncSerialCreate = traceMap.get(ncSerialMaster.getNcTransactSn());
                ncSerialMaster.setQuantity(ncSerialCreate.getQuantity());
            });
        }
        return ncSerialMasterList;
    }
    
    public NcSerialCreate getNcSerialCreateByLetter(long ncsn, String ncLetter, String businessUnit, long ncTransactSn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", ncLetter));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncTransactSn", ncTransactSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        NcSerialCreate ncSerialCreate = querySingle(NcSerialCreate.class, conditions);
        return ncSerialCreate;
    }
    
    public List<NcSerialCreate> getNcSerialCreateListByLetter(long ncsn, String ncLetter, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", ncLetter));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<NcSerialCreate> ncSerialCreateList = queryList(NcSerialCreate.class, conditions);
        return ncSerialCreateList;
    }

    
    public List<NcSerialMaster> getNcSerialCreateFromNcSerialDisp(long ncsn, String aLetter, String businessUnit, boolean forAssigned, long lineNumber) {
        List<NcSerialMaster> response = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcSerialCreate> criteria = builder.createQuery(NcSerialCreate.class);
        Root<NcSerialCreate> root = criteria.from(NcSerialCreate.class);
        List<Predicate> predicates = new ArrayList<>();

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<NcSerialDisp> subRoot = subquery.from(NcSerialDisp.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("businessUnit"), businessUnit));
        subPredicates.add(builder.equal(subRoot.get("ncsn"), ncsn));
        if(forAssigned) {
            subPredicates.add(builder.equal(subRoot.get("lineNumber"), lineNumber));
        }
        if(aLetter != null) {
            subPredicates.add(builder.equal(subRoot.get("ncLetter"), aLetter));
        }
        subquery.select(subRoot.get("ncTransactSn"))
                .where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])))
                .groupBy(subRoot.get("ncTransactSn"));
        if(forAssigned) {
            predicates.add(builder.in(root.get("ncTransactSn")).value(subquery));
        } else {
            predicates.add(builder.not(builder.in(root.get("ncTransactSn")).value(subquery)));
        }
        predicates.add(builder.equal(root.get("ncLetter"), aLetter));
        predicates.add(builder.equal(root.get("ncsn"), ncsn));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<NcSerialCreate> ncSerialCreateList = session.createQuery(criteria).getResultList();

        Map<Long, NcSerialCreate> ncCreateMap = new HashMap<>();
        Map<Long, NcSerialMaster> ncSerialMasterMap = new HashMap<>();
        List<Long> ncTransSnList = new ArrayList<>();
        for (NcSerialCreate ncSerialCreate : ncSerialCreateList) {
            ncTransSnList.add(ncSerialCreate.getNcTransactSn());
            if (ncTransSnList.size() == 999) {
                findAndSetSerialMasterMap(session, ncsn, businessUnit, ncTransSnList, ncSerialMasterMap);
                ncTransSnList.clear();
            }
        }

        if (!ncTransSnList.isEmpty()) {
            findAndSetSerialMasterMap(session, ncsn, businessUnit, ncTransSnList, ncSerialMasterMap);
            ncTransSnList.clear();
        }

        for (NcSerialCreate ncSerialCreate : ncSerialCreateList) {
            NcSerialMaster ncSerialMaster = ncSerialMasterMap.get(ncSerialCreate.getNcTransactSn());
            if (ncSerialMaster != null) {
                ncCreateMap.put(ncSerialCreate.getNcTransactSn(), ncSerialCreate);
                response.add(ncSerialMaster);
            }
        }

        if(forAssigned && !StringHelper.isNullorEmpty(aLetter) && !isNull(response) && !response.isEmpty()){
            List<NcSerialDisp>  ncSerialDispList = getNcSerialDispListByLetterLine(ncsn, aLetter, lineNumber, businessUnit);
            HashMap<Long, NcSerialDisp> traceMap = new HashMap<>();
            ncSerialDispList.forEach((ncSerialDisp) ->{
                traceMap.put(ncSerialDisp.getNcTransactSn(), ncSerialDisp);
            });
            response.forEach((ncSerialMaster) -> {
//                session.detach(ncSerialMaster);
                NcSerialDisp ncSerialDisp = traceMap.get(ncSerialMaster.getNcTransactSn());
                ncSerialMaster.setQuantity(ncSerialDisp.getQuantity());
            });
        }
        else if(!forAssigned && !StringHelper.isNullorEmpty(aLetter) && !isNull(response) && !response.isEmpty()){
            response.forEach((ncSerialMaster) -> {
               ncSerialMaster.setQuantity(ncCreateMap.get(ncSerialMaster.getNcTransactSn()).getQuantity());
           });
        }
        return response;

    }

    void findAndSetSerialMasterMap(Session session, Long ncsn, String businessUnit, List<Long> ncTransSnList, Map<Long, NcSerialMaster> ncSerialMasterMap) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.IN, "ncTransactSn", ncTransSnList));
        List<NcSerialMaster> ncSerialMasterList = queryList(NcSerialMaster.class, conditions, session);
        if (ncSerialMasterList != null) {
            for (NcSerialMaster ncSerialMaster : ncSerialMasterList) {
                ncSerialMasterMap.put(ncSerialMaster.getNcTransactSn(), ncSerialMaster);
            }
        }
    }

    public List<NcSerialMaster> getSerialByTransactSn(long ncsn, String businessUnit, List<Long> ncTransactSn) {
        if(ncTransactSn.isEmpty()) {
            return new ArrayList<>();
        } else {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
            conditions.add(new QueryCondition(ConditionType.IN, "ncTransactSn", ncTransactSn));
            List<NcSerialMaster> ncSerialDispList = queryList(NcSerialMaster.class, conditions);
            return ncSerialDispList;   
        }
    }
    
    public List<NcSerialMaster> getNcSerialCreateFromNcSerialCls(long ncsn, String aLetter, String businessUnit, boolean forAssigned, long lineNumber) {
        List<NcSerialMaster> response = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcSerialDisp> criteria = builder.createQuery(NcSerialDisp.class);
        Root<NcSerialDisp> root = criteria.from(NcSerialDisp.class);
        List<Predicate> predicates = new ArrayList<>();
        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<NcSerialCls> subRoot = subquery.from(NcSerialCls.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("businessUnit"), businessUnit));
        subPredicates.add(builder.equal(subRoot.get("ncsn"), ncsn));
        if(forAssigned) {
            subPredicates.add(builder.equal(subRoot.get("lineNumber"), lineNumber));
        }
        if(aLetter != null){
            subPredicates.add(builder.equal(subRoot.get("ncLetter"), aLetter));
        }
        subquery.select(subRoot.get("ncTransactSn"))
                .where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])))
                .groupBy(subRoot.get("ncTransactSn"));
        if(forAssigned) {
            predicates.add(builder.in(root.get("ncTransactSn")).value(subquery));
        } else {
            predicates.add(builder.not(builder.in(root.get("ncTransactSn")).value(subquery)));
        }
        predicates.add(builder.equal(root.get("lineNumber"), lineNumber));
        predicates.add(builder.equal(root.get("ncLetter"), aLetter));
        predicates.add(builder.equal(root.get("ncsn"), ncsn));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<NcSerialDisp> ncSerialDispList = session.createQuery(criteria).getResultList();

        HashMap<Long, NcSerialDisp> ncDispMap = new HashMap<>();
        for(NcSerialDisp ncSerialDisp : ncSerialDispList) {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncSerialDisp.getNcsn()));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", ncSerialDisp.getBusinessUnit()));
            conditions.add(new QueryCondition(ConditionType.EQ, "ncTransactSn", ncSerialDisp.getNcTransactSn()));
            NcSerialMaster ncSerialMaster = querySingle(NcSerialMaster.class, conditions);
            if (ncSerialMaster != null) {
                session.detach(ncSerialMaster);
                response.add(ncSerialMaster);
            }
            ncDispMap.put(ncSerialDisp.getNcTransactSn(), ncSerialDisp);
        }
        if(forAssigned && !StringHelper.isNullorEmpty(aLetter) && !isNull(response) && !response.isEmpty()){
            List<NcSerialCls>  ncSerialClsList = getNcSerialClsListByLetterLine(ncsn, aLetter, lineNumber, businessUnit);
            HashMap<Long, NcSerialCls> traceMap = new HashMap<>();
            ncSerialClsList.forEach((ncSerialCls) ->{
                traceMap.put(ncSerialCls.getNcTransactSn(), ncSerialCls);
            });
            response.forEach((ncSerialMaster) -> {
//                session.detach(ncSerialMaster);
                NcSerialCls ncSerialCls = traceMap.get(ncSerialMaster.getNcTransactSn());
                ncSerialMaster.setQuantity(ncSerialCls.getQuantity());
            });
        }
        else if(!forAssigned && !StringHelper.isNullorEmpty(aLetter) && !isNull(response) && !response.isEmpty()){
            response.forEach((ncSerialMaster) -> {
               ncSerialMaster.setQuantity(ncDispMap.get(ncSerialMaster.getNcTransactSn()).getQuantity());
           });
        }
        return response;
    }


    public NcSerialCreate getNcSerialCreate(long ncsn, String aLetter, long anNcTransactSn, String aBusinessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", aLetter));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncTransactSn", anNcTransactSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aBusinessUnit));
        NcSerialCreate record = querySingle(NcSerialCreate.class, conditions);
        return record;
    }

    
    public NcSerialDisp getNcSerialDisp(long ncsn, String aLetter, long anNcTransactSn, String aBusinessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", aLetter));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncTransactSn", anNcTransactSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aBusinessUnit));
        NcSerialDisp record = querySingle(NcSerialDisp.class, conditions);
        return record;
    }
    
    public List<NcSerialDisp> getNcSerialDispListByLetterLine(long ncsn, String aLetter, long lineNumber, String aBusinessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", aLetter));
        conditions.add(new QueryCondition(ConditionType.EQ, "lineNumber", lineNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aBusinessUnit));
        List<NcSerialDisp> record = queryList(NcSerialDisp.class, conditions);
        return record;
    }

    public List<NcSerialDisp> getNcSerialDispListByLetter(long ncsn, String aLetter, String aBusinessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", aLetter));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aBusinessUnit));
        List<NcSerialDisp> record = queryList(NcSerialDisp.class, conditions);
        return record;
    }

    public NcSerialDisp getNcSerialDisp(Session session, long ncsn, String letter, long transSn, String busUnit, long lineNum) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcSerialDisp> criteria = builder.createQuery(NcSerialDisp.class);
        Root<NcSerialDisp> root = criteria.from(NcSerialDisp.class);

        final List<Predicate> predicates = new ArrayList<>(5);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("ncsn"), ncsn));
        predicates.add(builder.equal(root.get("ncLetter"), letter));
        predicates.add(builder.equal(root.get("lineNumber"), lineNum));
        predicates.add(builder.equal(root.get("ncTransactSn"), transSn));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<NcSerialDisp> response = session.createQuery(criteria).getResultList();
        
        if(response.isEmpty()) {
            return null;
        }
        return response.get(0);
    }
    
    public NcSerialCls getNcSerialCls(long ncsn, String aLetter, long anNcTransactSn, String aBusinessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", aLetter));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncTransactSn", anNcTransactSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aBusinessUnit));
        NcSerialCls record = querySingle(NcSerialCls.class, conditions);
        return record;
    }
    
    public NcSerialCls getNcSerialCls(long ncsn, String aLetter, long anNcTransactSn, String aBusinessUnit, long lineNumber) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", aLetter));
        conditions.add(new QueryCondition(ConditionType.EQ, "lineNumber", lineNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncTransactSn", anNcTransactSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aBusinessUnit));
        NcSerialCls record = querySingle(NcSerialCls.class, conditions);
        return record;
    }
    
    public NcSerialCls getNcSerialCls(long ncsn, String aLetter, String aBusinessUnit, long lineNumber) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", aLetter));
        conditions.add(new QueryCondition(ConditionType.EQ, "lineNumber", lineNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aBusinessUnit));
        NcSerialCls record = querySingle(NcSerialCls.class, conditions);
        return record;
    }

    public List<NcSerialCls> getNcSerialClsListByLetterLine(long ncsn, String aLetter, long lineNumber, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", aLetter));
        conditions.add(new QueryCondition(ConditionType.EQ, "lineNumber", lineNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aBusinessUnit));
        List<NcSerialCls> record = queryList(NcSerialCls.class, conditions, session);
        return record;
    }

    public List<NcSerialDisp> getNcSerialDispList(long ncsn, String busUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getNcSerialDispList(session, ncsn, busUnit);
    }
    
    public List<NcSerialDisp> getNcSerialDispList(Session session, long ncsn, String busUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", busUnit));
        List<NcSerialDisp> records = queryList(NcSerialDisp.class, conditions, session);
        return records;
    }

    //JPC 12/27/15
    
    public long getNcSerialCreateCount(long ncsn, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aBusinessUnit));
        List<NcSerialCreate> record = queryList(NcSerialCreate.class, conditions, session);
        return record.size();
    }

    public void deleteNcSerialCreate(NcSerialCreate traceableElement) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            session.delete(traceableElement);

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

//    public void getNcSerialMasterBasedOnNcTransactSn(String businessUnit, long ncTransactSn, long ncsn){
//
//    }
    public void saveNcSerialCreate(NcSerialCreate traceableElement) throws IllegalAccessException, InvocationTargetException {
        writeNcSerialCreate(traceableElement, true);
    }

    public void updateNcSerialCreate(NcSerialCreate traceableElement) throws IllegalAccessException, InvocationTargetException {
        writeNcSerialCreate(traceableElement, false);
    }

    private void writeNcSerialCreate(NcSerialCreate traceableElement, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            if(isNewRecord) {
                session.save(traceableElement);
            } else {
                session.update(traceableElement);
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    public void writeNcSerialCreate(Session session, NcSerialCreate nsc, boolean isNew) throws Exception {
        if(isNew) {
            session.save(nsc);
        } else {
            session.update(nsc);
        }
    }

    public void deleteNcSerialDisp(NcSerialDisp traceableElement) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            session.delete(traceableElement);

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    public void saveNcSerialDisp(NcSerialDisp traceableElement) throws IllegalAccessException, InvocationTargetException {
        writeNcSerialDisp(traceableElement, true);
    }

    public void updateNcSerialDisp(NcSerialDisp traceableElement) throws IllegalAccessException, InvocationTargetException {
        writeNcSerialDisp(traceableElement, false);
    }

    private void writeNcSerialDisp(NcSerialDisp traceableElement, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            if(isNewRecord) {
                session.save(traceableElement);
            } else {
                session.update(traceableElement);
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    public void writeNcSerialDisp(Session session, NcSerialDisp nsd) {
        session.saveOrUpdate(nsd);
    }
    
    private long getNcSerialDispCount(long ncsn, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aBusinessUnit));
        List<NcSerialDisp> records = queryList(NcSerialDisp.class, conditions, session);
        return records.size();
    }

    
    public void deleteNcSerialCls(NcSerialCls traceableElement) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            session.delete(traceableElement);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    public void saveNcSerialCls(NcSerialCls traceableElement) throws IllegalAccessException, InvocationTargetException {
        writeNcSerialCls(traceableElement, true);
    }

    public void updateNcSerialCls(NcSerialCls traceableElement) throws IllegalAccessException, InvocationTargetException {
        writeNcSerialCls(traceableElement, false);
    }

    private void writeNcSerialCls(NcSerialCls traceableElement, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        System.out.println("GOT NCSN: " + traceableElement.getNcsn() + " LETTER: " + traceableElement.getNcLetter() + " LINE NUMBER: " + traceableElement.getLineNumber() + " BUSINESS UNIT: " + traceableElement.getBusinessUnit());
        
        try {
            if(isNewRecord) {
                session.save(traceableElement);
            } else {
                session.update(traceableElement);
            }
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    public List<NcDispManager> getNcDispManagerList(Session session, String busUnit, long ncsn, String letter) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcDispManager> criteria = builder.createQuery(NcDispManager.class);
        Root<NcDispManager> root = criteria.from(NcDispManager.class);

        final List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("ncsn"), ncsn));
        if(StringUtils.isNotEmpty(letter)) {
            predicates.add(builder.equal(root.get("ncLetter"), letter));
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<NcDispManager> response = session.createQuery(criteria).getResultList();
        
        return response;
    }

    public NcDispManager getNcDispManager(Session session, long ncsn, String letter, long lineNum, String busUnit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcDispManager> criteria = builder.createQuery(NcDispManager.class);
        Root<NcDispManager> root = criteria.from(NcDispManager.class);

        final List<Predicate> predicates = new ArrayList<>(4);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("ncsn"), ncsn));
        predicates.add(builder.equal(root.get("ncLetter"), letter));
        predicates.add(builder.equal(root.get("lineNumber"), lineNum));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<NcDispManager> response = session.createQuery(criteria).getResultList();
        
        if(response.isEmpty()) {
            return null;
        }
        return response.get(0);
    }
    
    public void writeNcDispManager(Session session, NcDispManager dm) {
        session.saveOrUpdate(dm);
        NcDispManagerHist hist = new NcDispManagerHist();
        BeanUtils.copyProperties(dm, hist);
        session.save(hist);
    }
    
    public void deleteNcDispManager(Session session, NcDispManager dm) {
        session.delete(dm);
    }
    
    public List<NcPwadmin> getNcPwadmins(String aLoginId, String aBusinessUnit) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append("select NC_PWADMIN.* from NC_PWADMIN where BUSINESS_UNIT = :BUSINESS_UNIT and SECURITY_GROUP in ");
        sql.append(" (select SECURITY_GROUP from AC_ID_SECGRP_REL where LOGINID = :LOGINID and BUSINESS_UNIT = :BUSINESS_UNIT)");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(NcPwadmin.class);

        query.setParameter("LOGINID", aLoginId);
        query.setParameter("BUSINESS_UNIT", aBusinessUnit);

        List<NcPwadmin> pwadmins = query.list();

        return pwadmins;
    }

    public void mrbUpload(Nonconform aNonconformance, String holdStatus, String masterBusinessUnit) throws Exception {
        mrbUpload(aNonconformance,holdStatus,masterBusinessUnit,null);
    }
    public void mrbUpload(Nonconform aNonconformance, String holdStatus, String masterBusinessUnit, String outboundType) throws Exception {
        if(isNull(aNonconformance.getWorkOrder()) || aNonconformance.getWorkOrder().isEmpty()) {
            return;
        }

        long transId = updateGHostTrans(aNonconformance, holdStatus,outboundType);
        updateGHostTransDisp(aNonconformance, transId, masterBusinessUnit);
    }

    
    public NcApprovalResultListDTO getNcApprovals(Long ncsn, String businessUnit, String ncTypeCode, Boolean enableApprovalRelation) {
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = null;
        StringBuilder sql = null;

        if(enableApprovalRelation) {
            sql = new StringBuilder(2048);
            sql.append("SELECT NA.NC_TYPE, NA.APPROVAL_GROUP, NA.DISPOSITION, NA.ASMNT_ORDER, NA.APPLY_TO_WA, NA.APPLY_TO_POPUP, NA.BUSINESS_UNIT, NA.LOCATE_CODE, \n");
            sql.append("NA.DATE_MODIFIED, NA.WHO_MODIFIED, NA.NC_APPROVALS_PK, NA.MINIMUM_EXTENDED_COST, NA.MAXIMUM_EXTENDED_COST, \n");
            sql.append("GAP.FORCE_LOGINID_USE  \n");
            sql.append("FROM NC_APPROVALS NA, G_APPR_GROUPS GAP, NCLINE_D ND, NONCONFORM NON  \n");
            sql.append("WHERE (ND.NCSN = :ncsn)  \n");
            sql.append("AND (ND.BUSINESS_UNIT = :businessUnit)  \n");
            sql.append("AND (NON.NCSN = :ncsn)  \n");
            sql.append("AND (NON.BUSINESS_UNIT = :businessUnit)  \n");
            sql.append("AND ((NA.LOCATE_CODE IS NULL) OR (NA.LOCATE_CODE = '') OR (NA.LOCATE_CODE = NON.NC_LOCATION))  \n");
            sql.append("AND (NA.BUSINESS_UNIT = NON.BUSINESS_UNIT)  \n");
            sql.append("AND (NA.DISPOSITION = ND.DISPOSITION)  \n");
            sql.append("AND (NA.BUSINESS_UNIT = ND.BUSINESS_UNIT)  \n");
            sql.append("AND (NA.APPROVAL_GROUP = GAP.APPROVAL_GROUP)  \n");
            sql.append("AND (NA.BUSINESS_UNIT = GAP.BUSINESS_UNIT)  \n");
            sql.append("AND (NA.APPLY_TO_WA = 'T')  \n");
            sql.append("AND (NA.NC_TYPE = :ncTypeCode)  \n");
            sql.append("ORDER BY NA.ASMNT_ORDER, NA.APPROVAL_GROUP  \n");

            query = session.createNativeQuery(sql.toString());
            query.setParameter("ncsn", ncsn);
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("ncTypeCode", ncTypeCode);

            List<Object[]> queryResponse = query.list();
            if(!queryResponse.isEmpty()) {
                List<NcApprovalResultDTO> ncApprovalResultList = new ArrayList();
                for(Object[] queryRow : queryResponse) {
                    ncApprovalResultList.add(new NcApprovalResultDTO(queryRow));
                }
                for(NcApprovalResultDTO ncApprovalResult : ncApprovalResultList) {
                    if(!isNull(ncApprovalResult.getLocateCode()) || !"".equals(ncApprovalResult.getLocateCode())) {
                        //If one element contains a non empty result code, we return the queryResults.
                        NcApprovalResultListDTO response = new NcApprovalResultListDTO();
                        response.setNcApprovalResultList(ncApprovalResultList);
                        return response;
                    }
                }
            }
        }

        sql = new StringBuilder(2048);
        sql.append("SELECT NA.NC_TYPE, NA.APPROVAL_GROUP, NA.DISPOSITION, NA.ASMNT_ORDER, NA.APPLY_TO_WA, NA.APPLY_TO_POPUP, NA.BUSINESS_UNIT, NA.LOCATE_CODE, \n");
        sql.append("NA.DATE_MODIFIED, NA.WHO_MODIFIED, NA.NC_APPROVALS_PK, NA.MINIMUM_EXTENDED_COST, NA.MAXIMUM_EXTENDED_COST, \n");
        sql.append("GAP.FORCE_LOGINID_USE  \n");
        sql.append("FROM NC_APPROVALS NA, G_APPR_GROUPS GAP, NCLINE_D ND  \n");
        sql.append("WHERE (ND.NCSN = :ncsn)  \n");
        sql.append("AND (ND.BUSINESS_UNIT = :businessUnit)  \n");
        sql.append("AND (NA.APPROVAL_GROUP = GAP.APPROVAL_GROUP)  \n");
        sql.append("AND (NA.BUSINESS_UNIT = GAP.BUSINESS_UNIT)  \n");
        sql.append("AND (NA.DISPOSITION = ND.DISPOSITION)  \n");
        sql.append("AND (NA.BUSINESS_UNIT = ND.BUSINESS_UNIT)  \n");
        sql.append("AND ((NA.LOCATE_CODE IS NULL) or (NA.LOCATE_CODE = ''))  \n");
        sql.append("AND (NA.APPLY_TO_WA = 'T')  \n");
        sql.append("AND (NA.NC_TYPE = :ncTypeCode)  \n");
        sql.append("ORDER BY NA.ASMNT_ORDER, NA.APPROVAL_GROUP \n");

        query = session.createNativeQuery(sql.toString());
        query.setParameter("ncsn", ncsn);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("ncTypeCode", ncTypeCode);

        List<Object[]> queryResponse = query.list();
        if(!queryResponse.isEmpty()) {
            List<NcApprovalResultDTO> ncApprovalResultList = new ArrayList();
            for(Object[] queryRow : queryResponse) {
                ncApprovalResultList.add(new NcApprovalResultDTO(queryRow));
            }
            NcApprovalResultListDTO response = new NcApprovalResultListDTO();
            response.setNcApprovalResultList(ncApprovalResultList);
            return response;
        }

        return new NcApprovalResultListDTO();
    }

    private long updateGHostTrans(Nonconform aNonconformance, String holdStatus, String outboundType) throws SQLException {
        String QtySubSelect = "(SELECT COALESCE(SUM(LINE_QTY), 0) as %s FROM NCLINE_D WHERE NCSN = :NCSN and BUSINESS_UNIT = :BUSINESS_UNIT "
                + " and exists (select 1 from G_DISP_CODES where NCLINE_D.DISPOSITION = G_DISP_CODES.DIS_CODE and G_DISP_CODES.MRP_DIS_CODE = '%s')), ";

        Session session = sessionFactory.getCurrentSession();
        
        GWorkOrderOperationSteps steps = getUploadSteps(session, aNonconformance);

        String hostOrg = "";
        String opControlInspection = "F";
        String opControlManufacturing = "F";
        String opControlOsp = "F";
        String mrpTypeForTimeZoneConversion = null;

        if(!isNull(steps)) {
            if(!isNull(steps.getHostOrganization()) && !steps.getHostOrganization().isEmpty()) {
                hostOrg = steps.getHostOrganization();
            }

            if(!isNull(steps.getOpControlInspection()) && !steps.getOpControlInspection().isEmpty()) {
                opControlInspection = steps.getOpControlInspection();
            }

            if(!isNull(steps.getOpControlManufacturing()) && !steps.getOpControlManufacturing().isEmpty()) {
                opControlManufacturing = steps.getOpControlManufacturing();
            }

            if(!isNull(steps.getOpControlOsp()) && !steps.getOpControlOsp().isEmpty()) {
                opControlOsp = steps.getOpControlOsp();
            }

            mrpTypeForTimeZoneConversion = steps.getHostMrpType();
        }
        String timeZoneId = null;
        if (EnumTypes.MRP_TYPE.TIPQA.getValue().equals(mrpTypeForTimeZoneConversion)) {
            timeZoneId = interfaceDAO.getTimeZoneFromInterfaceProfile(aNonconformance.getBusinessUnit(), session);
        }

        StringBuilder sql = new StringBuilder(2048);
        sql.append("INSERT INTO G_HOST_TRANS (MODULE_CODE, ");
        sql.append(" QA_ORDER_NUMBER, NCSN, NC_SUMMARY, QTY_ACCEPTED, QTY_REJECTED, ");
        sql.append(" QTY_SCRAP, QTY_MRB, QTY_DESTROYED, ");
        if(aNonconformance.getNcDateCls() != null) {
            sql.append(" DATE_COMPLETED, ");
        }
        sql.append(" LOCATION, TRANSTAT, TRANS_ID, INSP_BY, BUSINESS_UNIT, PART_NUMBER, PART_REVISION,");
        sql.append(" OPERATION_CODE, NCNUMBER, NC_REFERENCE_DOC, ");
        sql.append(" STEP_ORDER, STEP_ORDER_SUB, HOST_ORGANIZATION, ORIG_LOT_QTY, PERSONNEL_ID, ");
        sql.append(" OP_CONTROL_INSPECTION, OP_CONTROL_MANUFACTURING, OP_CONTROL_OSP, ");
        sql.append(" HOLD_STATUS, DATE_MODIFIED)");
        sql.append(" VALUES (:MODULE_CODE, :QA_ORDER_NUMBER, :NCSN, :NC_SUMMARY, ");
        if ("N".equals(outboundType)) {
            sql.append("0,0,0,:QTY_MRB,0,");
        } else {
            sql.append(String.format(QtySubSelect, "QTY_ACCEPTED", "A"));
            sql.append(String.format(QtySubSelect, "QTY_REJECTED", "R"));
            sql.append(String.format(QtySubSelect, "QTY_SCRAP", "S"));
            sql.append(String.format(QtySubSelect, "QTY_MRB", "M"));
            sql.append(String.format(QtySubSelect, "QTY_DESTROYED", "D"));
        }
        if(aNonconformance.getNcDateCls() != null) {
            sql.append(" :DATE_COMPLETED, ");
        }
        sql.append(" :LOCATION, :TRANSTAT, :TRANS_ID, :INSP_BY, :BUSINESS_UNIT, ");
        sql.append(" :PART_NUMBER, :PART_REVISION, :OPERATION_CODE, :NCNUMBER, :NC_REFERENCE_DOC,");
        sql.append(" :STEP_ORDER, :STEP_ORDER_SUB, :HOST_ORGANIZATION, :ORIG_LOT_QTY, :PERSONNEL_ID, ");
        sql.append(" :OP_CONTROL_INSPECTION, :OP_CONTROL_MANUFACTURING, :OP_CONTROL_OSP, ");
        sql.append(" :HOLD_STATUS, :DATE_MODIFIED)");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GHostTrans.class);

        query.setParameter("MODULE_CODE", "NC");
        query.setParameter("QA_ORDER_NUMBER", aNonconformance.getWorkOrder());
        query.setParameter("NCSN", aNonconformance.getNcsn());
        query.setParameter("NC_SUMMARY", aNonconformance.getNcSummary());
        if ("N".equals(outboundType)) {
            query.setParameter("QTY_MRB", aNonconformance.getNcQtyNc());
        }
        Date currentDate = dateUtils.getCurrentUTCDate();
        Date ncDateCls = aNonconformance.getNcDateCls();
        if (!StringHelper.isNullorEmpty(timeZoneId)) {
            ncDateCls = dateUtils.convertToBuTimeZone(ncDateCls, timeZoneId);
            currentDate = dateUtils.convertToBuTimeZone(currentDate, timeZoneId);
        }
        if(aNonconformance.getNcDateCls() != null) {
            query.setParameter("DATE_COMPLETED", ncDateCls);
        }
        query.setParameter("LOCATION", aNonconformance.getNcLocation() == null ? "" : aNonconformance.getNcLocation());
        query.setParameter("TRANSTAT", "R");

        ZNextId nextId = getNext("G_HOST_TRANS", aNonconformance.getBusinessUnit(), "TRANS_ID");
        long aTransId = nextId.getNextId();
        query.setParameter("TRANS_ID", aTransId);

        query.setParameter("INSP_BY", aNonconformance.getNcInspector());
        query.setParameter("BUSINESS_UNIT", aNonconformance.getBusinessUnit());
        query.setParameter("PART_NUMBER", aNonconformance.getNcPn() == null ? "" : aNonconformance.getNcPn());
        query.setParameter("PART_REVISION", aNonconformance.getNcPnRev() == null ? "" : aNonconformance.getNcPnRev());
        query.setParameter("NCNUMBER", aNonconformance.getNcnumber());
        query.setParameter("NC_REFERENCE_DOC", aNonconformance.getNcReferenceDoc() == null ? "" : aNonconformance.getNcReferenceDoc());

        //JPC 12/27/15 Populate the rotuing data fields based on the NC Status
        if(aNonconformance.getNcStatus().equals("WD")) {
            query.setParameter("OPERATION_CODE", aNonconformance.getHoldOperationCode() == null ? "" : aNonconformance.getHoldOperationCode());

            Long stepOrder = aNonconformance.getHoldStepOrder() == null ? 0 : aNonconformance.getHoldStepOrder();
            Long subStepOrder = aNonconformance.getHoldStepOrderSub() == null ? 1 : aNonconformance.getHoldStepOrderSub();

            query.setParameter("STEP_ORDER", stepOrder);
            query.setParameter("STEP_ORDER_SUB", subStepOrder);
        } else {
            if(aNonconformance.getNcStatus().equals("CLS")) {
                String operationCode = "";
                long stepOrder = 0;
                long subStepOrder = 0;
                if(aNonconformance.getReworkOperationCode() != null) {
                    operationCode = aNonconformance.getReworkOperationCode() == null ? "" : aNonconformance.getReworkOperationCode();
                    stepOrder = aNonconformance.getReworkStepOrder() == null ? 0 : aNonconformance.getReworkStepOrder();
                    subStepOrder = aNonconformance.getReworkStepOrderSub() == null ? 1 : aNonconformance.getReworkStepOrderSub();
                } else {
                    if(aNonconformance.getHoldOperationCode() != null) {
                        operationCode = aNonconformance.getHoldOperationCode() == null ? "" : aNonconformance.getHoldOperationCode();
                        stepOrder = aNonconformance.getHoldStepOrder() == null ? 0 : aNonconformance.getHoldStepOrder();
                        subStepOrder = aNonconformance.getHoldStepOrderSub() == null ? 1 : aNonconformance.getHoldStepOrderSub();
                    } else {
                        operationCode = aNonconformance.getOperationCode() == null ? "" : aNonconformance.getOperationCode();
                        stepOrder = aNonconformance.getStepOrder() == null ? 0 : aNonconformance.getStepOrder();
                        subStepOrder = aNonconformance.getStepOrderSub() == null ? 1 : aNonconformance.getStepOrderSub();
                    }
                }
                query.setParameter("OPERATION_CODE", operationCode);
                query.setParameter("STEP_ORDER", stepOrder);
                query.setParameter("STEP_ORDER_SUB", subStepOrder);
            } else {  //NEW
                query.setParameter("OPERATION_CODE", aNonconformance.getOperationCode() == null ? "" : aNonconformance.getOperationCode());

                Long stepOrder = aNonconformance.getStepOrder() == null ? 0 : aNonconformance.getStepOrder();
                Long subStepOrder = aNonconformance.getStepOrderSub() == null ? 1 : aNonconformance.getStepOrderSub();

                query.setParameter("STEP_ORDER", stepOrder);
                query.setParameter("STEP_ORDER_SUB", subStepOrder);
            }
        }
        query.setParameter("HOST_ORGANIZATION", hostOrg);
        query.setParameter("ORIG_LOT_QTY", aNonconformance.getNcLotQty());
        query.setParameter("PERSONNEL_ID", userDAO.getPersonnelId(aNonconformance.getWhoModified()));
        query.setParameter("OP_CONTROL_INSPECTION", opControlInspection);
        query.setParameter("OP_CONTROL_MANUFACTURING", opControlManufacturing);
        query.setParameter("OP_CONTROL_OSP", opControlOsp);
        query.setParameter("HOLD_STATUS", holdStatus);  //JPC 12/27/15
        query.setParameter("DATE_MODIFIED", currentDate);  //JPC 12/27/15

        query.executeUpdate();

        return aTransId;  //JPC 12/27/15  used to find the PK in updateGHostTransDisp
    }

    
    private void updateGHostTransDisp(Nonconform aNonconformance, long transId, String masterBusinessUnit) throws SQLException {

        Session session = sessionFactory.getCurrentSession();
        GWorkOrderOperationSteps steps = getUploadSteps(session, aNonconformance);
        long recordCount;
        String TraceableSubSelect;
        String fromTable;

        String timeZoneId = null;
        if (steps != null && EnumTypes.MRP_TYPE.TIPQA.getValue().equals(steps.getHostMrpType())) {
            timeZoneId = interfaceDAO.getTimeZoneFromInterfaceProfile(aNonconformance.getBusinessUnit(), session);
        }

        //JPC Get the current status of the NC and use that to determine what table to query for serials
        if(aNonconformance.getNcStatus().equalsIgnoreCase("NEW")) {
            recordCount = getNcSerialMasterCount(aNonconformance.getNcsn(), aNonconformance.getBusinessUnit());
            TraceableSubSelect = "(select %s from NC_SERIAL_MASTER NSM where NSM.NC_TRANSACT_SN = NC_SERIAL_MASTER.NC_TRANSACT_SN "
                    + " and NSM.BUSINESS_UNIT = NC_SERIAL_MASTER.BUSINESS_UNIT), ";
            fromTable = "NC_SERIAL_MASTER";
        } else {
            if((!aNonconformance.getNcStatus().equalsIgnoreCase("CLS")) && (!aNonconformance.getNcStatus().equalsIgnoreCase("WCL"))) {
                recordCount = getNcSerialCreateCount(aNonconformance.getNcsn(), aNonconformance.getBusinessUnit());
                TraceableSubSelect = "(select %s from NC_SERIAL_MASTER where NC_SERIAL_MASTER.NC_TRANSACT_SN = NC_SERIAL_CREATE.NC_TRANSACT_SN "
                        + " and NC_SERIAL_MASTER.BUSINESS_UNIT = NC_SERIAL_CREATE.BUSINESS_UNIT), ";
                fromTable = "NC_SERIAL_CREATE";
            } else {
                recordCount = getNcSerialDispCount(aNonconformance.getNcsn(), aNonconformance.getBusinessUnit());
                TraceableSubSelect = "(select %s from NC_SERIAL_MASTER where NC_SERIAL_MASTER.NC_TRANSACT_SN = NC_SERIAL_DISP.NC_TRANSACT_SN "
                        + " and NC_SERIAL_MASTER.BUSINESS_UNIT = NC_SERIAL_DISP.BUSINESS_UNIT), ";
                fromTable = "NC_SERIAL_DISP";
            }
        }

        if(recordCount <= 0) {
            return;
        }

        //Get gHostTransPK, from transId and businessUnit
        //TODO: refactor this to utility or MRB/ghosttrans DAO.
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "transId", transId));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aNonconformance.getBusinessUnit()));
        GHostTrans gHostTrans = querySingle(session, GHostTrans.class, conditions);
        long gHostTransPk = gHostTrans.getGHostTransPk();

        StringBuilder sql = new StringBuilder(2048);

        ZNextId nextId = getNext("G_HOST_TRANS_DISP", aNonconformance.getBusinessUnit(), "TRANS_ID", recordCount);
        Long firstId = nextId.getNextId() - recordCount;

        sql.append("insert into G_HOST_TRANS_DISP (TRANS_ID, BUSINESS_UNIT, MODULE_CODE, ");
        sql.append(" QA_ORDER_NUMBER, TRANSTAT, SERIAL_NUM, LOT_CODE, DATE_CODE, DISPOSITION, QUANTITY, ");
        sql.append(" HOST_INSP_ID, HOST_SERIAL_LOT_SUB_KEY, HOST_TRANS_QTY, NCNUMBER, ARD_NUMBER, SYSTEM_LOT, HOST_ORDER_NUMBER, ");
        sql.append(" NCSN, DATE_MODIFIED, G_HOST_TRANS_PK) ");
        sql.append(" select (").append(firstId.toString()).append(" + ROW_NUMBER() OVER (ORDER BY NC_TRANSACT_SN)) as TRANSACT_SN, BUSINESS_UNIT, 'NC', :QA_ORDER_NUMBER, 'R', ");
        sql.append(String.format(TraceableSubSelect, "SN"));
        sql.append(String.format(TraceableSubSelect, "LOT_CODE"));
        sql.append(String.format(TraceableSubSelect, "DATE_CODE"));
        if(fromTable.equalsIgnoreCase("NC_SERIAL_DISP")) {
            sql.append(" (select MRP_DIS_CODE from G_DISP_CODES where DIS_CODE = ");
            sql.append("  (select DISPOSITION from NCLINE_D where NCLINE_D.NCSN = NC_SERIAL_DISP.NCSN ");
            sql.append("  and NCLINE_D.BUSINESS_UNIT = NC_SERIAL_DISP.BUSINESS_UNIT ");
            sql.append("  and NCLINE_D.NC_LETTER = NC_SERIAL_DISP.NC_LETTER ");
            sql.append("  and NCLINE_D.LINE_NUMBER = NC_SERIAL_DISP.LINE_NUMBER) ");
            sql.append("  and G_DISP_CODES.BUSINESS_UNIT in (NC_SERIAL_DISP.BUSINESS_UNIT, :MBU)), ");
        } else {
            sql.append(" '',");
        }
        sql.append("  QUANTITY, NULL, NULL, NULL, :NCNUMBER, NULL , NULL, NULL, :NCSN, :DATE_MODIFIED, :G_HOST_TRANS_PK ");
        sql.append("  from ").append(fromTable).append(" where NCSN = :NCSN and BUSINESS_UNIT = :BUSINESS_UNIT");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GHostTransDisp.class);

        query.setParameter("NCSN", aNonconformance.getNcsn());
        query.setParameter("BUSINESS_UNIT", aNonconformance.getBusinessUnit());
        if(fromTable.equalsIgnoreCase("NC_SERIAL_DISP")) {
            query.setParameter("MBU", masterBusinessUnit);
        }
        query.setParameter("QA_ORDER_NUMBER", aNonconformance.getWorkOrder());
        query.setParameter("NCNUMBER", aNonconformance.getNcnumber());
        Date currentDate = dateUtils.getCurrentUTCDate();
        if (!StringHelper.isNullorEmpty(timeZoneId)) {
            currentDate = dateUtils.convertToBuTimeZone(currentDate, timeZoneId);
        }
        query.setParameter("DATE_MODIFIED", currentDate);  //JPC 12/27/15
        query.setParameter("G_HOST_TRANS_PK", gHostTransPk);  //JPC 12/27/15

        query.executeUpdate();
    }

    private GWorkOrderOperationSteps getUploadSteps(Session session, Nonconform aNonconformance) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append("select * ");  //HOST_ORGANIZATION, OP_CONTROL_INSPECTION, OP_CONTROL_MANUFACTURING, OP_CONTROL_OSP
        sql.append(" from G_WORK_ORDER_OPERATION_STEPS gwoos " + getNolockString());
        sql.append(" where gwoos.WORK_ORDER = :WORK_ORDER ");
        sql.append(" and gwoos.BUSINESS_UNIT = :BUSINESS_UNIT ");
        sql.append(" and gwoos.OPERATION_CODE = :OPERATION_CODE ");
        sql.append(" and gwoos.STEP_ORDER = :STEP_ORDER ");
        sql.append(" and gwoos.STEP_ORDER_SUB = :STEP_ORDER_SUB ");
        sql.append(" and gwoos.STEP_SN in ( \n");
        sql.append(" SELECT MAX(STEP_SN) \n");
        sql.append(" FROM G_WORK_ORDER_OPERATION_STEPS gwoos2 "+getNolockString());
        sql.append(" WHERE gwoos2.WORK_ORDER = gwoos.WORK_ORDER \n");
        sql.append(" AND gwoos2.STEP_ORDER = gwoos.STEP_ORDER \n");
        sql.append(" AND gwoos2.STEP_ORDER_SUB = gwoos.STEP_ORDER_SUB \n");
        sql.append(" AND gwoos2.BUSINESS_UNIT = gwoos.BUSINESS_UNIT \n");
        sql.append(" AND gwoos2.AUDIT_TRAIL_REVISION  <= (select AUDIT_TRAIL_REVISION from G_WORK_ORDERS where WORK_ORDER = :WORK_ORDER and BUSINESS_UNIT = :BUSINESS_UNIT) \n");
        sql.append(" GROUP BY GROUP_ID) \n");

        NativeQuery query = session.createNativeQuery(sql.toString());

        Long stepOrder = aNonconformance.getStepOrder() == null ? 0 : aNonconformance.getStepOrder();
        Long subStepOrder = aNonconformance.getStepOrderSub() == null ? 1 : aNonconformance.getStepOrderSub();

        query.addEntity(GWorkOrderOperationSteps.class);
        query.setParameter("WORK_ORDER", aNonconformance.getWorkOrder());
        query.setParameter("BUSINESS_UNIT", aNonconformance.getBusinessUnit());
        query.setParameter("OPERATION_CODE", aNonconformance.getOperationCode());
        query.setParameter("STEP_ORDER", stepOrder);
        query.setParameter("STEP_ORDER_SUB", subStepOrder);
        return (GWorkOrderOperationSteps)query.uniqueResult();
    }

    private String getPaddedNcsn(long aNcsn) {
        String ncsn = String.valueOf(aNcsn);

        String paddedNcsn = "00000000".substring(ncsn.length()) + ncsn;

        return paddedNcsn;
    }

    //mwi 6/6/2016 #31965 - returns the highest Line Letter for a nonconformance
    
    public String getCurrentLineLetter(Long ncsn, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append("select MAX(NC_LETTER) ");
        sql.append(" from NCLINE ");
        sql.append(" where NCSN = :NCSN ");
        sql.append(" and BUSINESS_UNIT = :BUSINESS_UNIT ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("NCSN", ncsn);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        return (String)query.uniqueResult();
    }

    
    public List<NcApprovals> getNcApprovalGroups(List<String> businessUnitList, String ncType, List<String> dispositionList, String locateCode,
                                                 Boolean isEnableApprovalByLocateCode, Boolean excludeConditionalGroups) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<GroupQueryCondition> groupQueryConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncType", ncType));
        if(isEnableApprovalByLocateCode) {
            groupQueryConditions.add(new GroupQueryCondition(GroupCondtionOperationType.OR,
                    List.of(new QueryCondition(ConditionType.NULL, "locateCode", null),
                            new QueryCondition(ConditionType.EQ, "locateCode", ""),
                            new QueryCondition(ConditionType.EQ, "locateCode", locateCode))));
        } else {
            groupQueryConditions.add(new GroupQueryCondition(GroupCondtionOperationType.OR,
                    List.of(new QueryCondition(ConditionType.NULL, "locateCode", null),
                            new QueryCondition(ConditionType.EQ, "locateCode", ""))));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "disposition", dispositionList));
        if(excludeConditionalGroups) {
            conditions.add(new QueryCondition(ConditionType.NULL, "minimumExtendedCost", null));
            conditions.add(new QueryCondition(ConditionType.NULL, "maximumExtendedCost", null));
        }
        List<OrderCondition> orders = new ArrayList<>();
		orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "asmntOrder"));
        List<NcApprovals> ncApprovals = queryList(NcApprovals.class, conditions, session, orders, groupQueryConditions);
        return ncApprovals;
    }

    public Boolean checkForConditionalGroups(List<String> businessUnitList, String ncType, List<String> dispositionList, String locateCode,
                                                 Boolean isEnableApprovalByLocateCode, BigDecimal partExtendedCost) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcApprovals> criteria = builder.createQuery(NcApprovals.class);
        Root<NcApprovals> root = criteria.from(NcApprovals.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(root.get("ncType"), ncType));
        if(isEnableApprovalByLocateCode) {
            predicates.add(builder.or(builder.isNull(root.get("locateCode")), builder.equal(root.get("locateCode"), locateCode)));
        } else {
            predicates.add(builder.or(builder.isNull(root.get("locateCode")), builder.equal(root.get("locateCode"), "")));
        }
        predicates.add(builder.in(root.get("disposition")).value(dispositionList));
        //need to add the following conditions here
        //1) min is not null and max is not null and partExtendedCost is in between or equal
        //2) min is null and max is not null and partExtendedCost is less than or equal to max
        //3) min is not null and max is null and partExtendedCost is greated than min
        //now combine all the conjunctions in an or condition
        predicates.add(builder.or(
                builder.and(builder.isNotNull(root.get("minimumExtendedCost")),
                        builder.isNotNull(root.get("maximumExtendedCost")),
                        builder.lessThanOrEqualTo(root.get("minimumExtendedCost"), partExtendedCost),
                        builder.greaterThanOrEqualTo(root.get("maximumExtendedCost"), partExtendedCost)),
                builder.and(builder.isNull(root.get("minimumExtendedCost")),
                        builder.isNotNull(root.get("maximumExtendedCost")),
                        builder.greaterThanOrEqualTo(root.get("maximumExtendedCost"), partExtendedCost)),
                builder.and(builder.isNotNull(root.get("minimumExtendedCost")),
                        builder.isNull(root.get("maximumExtendedCost")),
                        builder.lessThanOrEqualTo(root.get("minimumExtendedCost"), partExtendedCost))));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<NcApprovals> ncApprovals = session.createQuery(criteria).getResultList();
        return !ncApprovals.isEmpty();
    }
    
    public List<NcApprovals> getNcApprovalGroups(List<String> businessUnitList, String ncType) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncType", ncType));
        List<OrderCondition> orders = new ArrayList<>();
		orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "asmntOrder"));
        List<NcApprovals> ncApprovals = queryList(NcApprovals.class, conditions, orders, session);
        return ncApprovals;
    }

    public Boolean saveNcAppr(NcAppr ncAppr) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncAppr.getNcsn()));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", ncAppr.getBusinessUnit()));
            conditions.add(new QueryCondition(ConditionType.EQ, "presp", ncAppr.getPresp()));
            //had to add pk because you can reject and have multiple if the same ncsn and presp now
            conditions.add(new QueryCondition(ConditionType.EQ, "ncApprPk", ncAppr.getNcApprPk()));
            NcAppr result = querySingle(session, NcAppr.class, conditions);
            if(result != null) {
                session.flush();
                session.clear();
                ncAppr.setNcApprPk(result.getNcApprPk());
            }
            session.saveOrUpdate(ncAppr);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    public List<NcAppr> getNcApprovals(long ncsn, String busUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getNcApprovals(session, ncsn, busUnit);
    }
    
    public List<NcAppr> getNcApprovals(Session session, long ncsn, String busUnit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcAppr> criteria = builder.createQuery(NcAppr.class);
        Root<NcAppr> root = criteria.from(NcAppr.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("ncsn"), ncsn));

        criteria.select(root).orderBy(
            builder.desc(root.get("revision")),
            builder.asc(root.get("asmntOrder"))    
        );

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<NcAppr> response = session.createQuery(criteria).getResultList();

        return response;
    }

    
    public List<NcAging> getNcActionHistory(long ncsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        List<OrderCondition> orders = new ArrayList<>();
		orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "actionDate"));
        List<NcAging> actionHistory = queryList(NcAging.class, conditions, orders, session);
        return actionHistory;
    }

    
    public List<Nonconform> getNonconformanceList(FindFormNCRequestDTO req, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        
        return getNonconformanceList(session, req, businessUnits);
    }
    
    public List<Nonconform> getNonconformanceList(Session session, FindFormNCRequestDTO req, List<String> businessUnits) {
        return getNonconformanceList(session, req, businessUnits, false);
    }
    
    public List<Nonconform> getNonconformanceList(Session session, FindFormNCRequestDTO req, List<String> businessUnits, boolean skipVoidedNC) {
        List<QueryCondition> conditions = new ArrayList<>();
        if(!StringHelper.isNullorEmpty(req.getNcNumber())) {
            if(req.getNcNumber().contains("%") || req.getNcNumber().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "ncnumber", req.getNcNumber()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "ncnumber", req.getNcNumber()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getPartNumber())) {
            if(req.getPartNumber().contains("%") || req.getPartNumber().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "ncPn", req.getPartNumber()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "ncPn", req.getPartNumber()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getReceiverNumber())) {
            if(req.getReceiverNumber().contains("%") || req.getReceiverNumber().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "ncRecNum", req.getReceiverNumber()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "ncRecNum", req.getReceiverNumber()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getWorkOrder())) {
            if(req.getWorkOrder().contains("%") || req.getWorkOrder().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "workOrder", req.getWorkOrder()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", req.getWorkOrder()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getSupplier())) {
            if(req.getSupplier().contains("%") || req.getSupplier().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "ncSupplier", req.getSupplier()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "ncSupplier", req.getSupplier()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getSummary())) {
            if(req.getSummary().contains("%") || req.getSummary().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "ncSummary", req.getSummary()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "ncSummary", req.getSummary()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getCommodityCode())) {
            if(req.getCommodityCode().contains("%") || req.getCommodityCode().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "ncCommodity", req.getCommodityCode()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "ncCommodity", req.getCommodityCode()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getFactoryCode())) {
            if(req.getFactoryCode().contains("%") || req.getFactoryCode().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "ncFactoryCode", req.getFactoryCode()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "ncFactoryCode", req.getFactoryCode()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getLocationCode())) {
            if(req.getLocationCode().contains("%") || req.getLocationCode().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "ncLocation", req.getLocationCode()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "ncLocation", req.getLocationCode()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getCustomer())) {
            if(req.getCustomer().contains("%") || req.getCustomer().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "customerNumber", req.getCustomer()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "customerNumber", req.getCustomer()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getProcessCode())) {
            if(req.getProcessCode().contains("%") || req.getProcessCode().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "processCode", req.getProcessCode()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "processCode", req.getProcessCode()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getWorkCenter())) {
            if(req.getWorkCenter().contains("%") || req.getWorkCenter().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "workCenter", req.getWorkCenter()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "workCenter", req.getWorkCenter()));
            }
        }
        if(req.getDateCreated() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "ncDateCreat", req.getDateCreated()));
        }
        if(req.getDateClosed() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "ncDateCls", req.getDateClosed()));
        }
        if(req.getDateModified() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "dateModified", req.getDateModified()));
        }
        if(!StringHelper.isNullorEmpty(req.getProject())) {
            if(req.getProject().contains("%") || req.getProject().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "ncProject", req.getProject()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "ncProject", req.getProject()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getProgramCode())) {
            if(req.getProgramCode().contains("%") || req.getProgramCode().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "ncProgramcode", req.getProgramCode()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "ncProgramcode", req.getProgramCode()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getPartCriticalityCode())) {
            if(req.getPartCriticalityCode().contains("%") || req.getPartCriticalityCode().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "ncPartCriticality", req.getPartCriticalityCode()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "ncPartCriticality", req.getPartCriticalityCode()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getProductGroup())) {
            if(req.getProductGroup().contains("%") || req.getProductGroup().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "productGroup", req.getProductGroup()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "productGroup", req.getProductGroup()));
            }
        }

        if(!StringHelper.isNullorEmpty(req.getNcStatus())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "ncStatus", req.getNcStatus()));
        }

        if(req.isShowLimitedRecord()) {
            Date currentDate = dateUtils.getCurrentUTCDate();
            Date filterDate = DateUtils.addOrSubtractMonths(currentDate, -12);
            conditions.add(new QueryCondition(ConditionType.GT, "ncDateCreat", filterDate));
        }

        if(skipVoidedNC) {
            conditions.add(new QueryCondition(ConditionType.NE, "ncStatus", "VD"));
        }

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<Nonconform> ncList = queryList(Nonconform.class, conditions, session);
        return ncList;
    }

    public List<Nonconform> getNcSplitList(Long ncsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getNcSplitList(session, ncsn, businessUnit);
    }

    public List<Nonconform> getNcSplitList(Session session,Long ncsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncnumber", ncsn));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        List<Nonconform> ncList = queryList(Nonconform.class, conditions, session);
        return ncList;
    }

    public List<Nonconform> lookUpNonconform(FindFormNCRequestDTO req, List<String> businessUnits, String customer){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        sql.append("    SELECT NONCONFORM.NCSN,");//0
        sql.append("	NONCONFORM.NC_PN,");//1
        sql.append("	NONCONFORM.NC_STATUS,");//2
        sql.append("	NONCONFORM.NC_TYPE,"); //3             
        sql.append("	NONCONFORM.NC_TYPE_REV,");//4
        sql.append("	NONCONFORM.NC_SUPPLIER,");//5
        sql.append("	NONCONFORM.NC_DATE_DIS,");//6
        sql.append("	NONCONFORM.NCNUMBER,");//7
        sql.append("	NONCONFORM.MOD_LINK_SN,");//8
        sql.append("	NONCONFORM.NC_WHO_RESP,");//9
        sql.append("	NONCONFORM.NC_DEPT_RESP,");//10
        sql.append("	NONCONFORM.NC_SUMMARY,");//11
        sql.append("	NONCONFORM.NC_PN_COST,");//12
        sql.append("	NONCONFORM.NC_QTY_NC,");//13
        sql.append("	NONCONFORM.NC_LOT_QTY,");//14
        sql.append("	NONCONFORM.NC_QTY_INSP,");//15
        sql.append("	NONCONFORM.NC_DATE_CREAT,");//16
        sql.append("	NONCONFORM.NC_PO,");//17
        sql.append("	NONCONFORM.NC_LN,");//18
        sql.append("	NONCONFORM.NC_REC_NUM,");//19
        sql.append("	NONCONFORM.NC_INSPECTOR,");//20
        sql.append("	NONCONFORM.NC_SUP_PN,");//21
        sql.append("	NONCONFORM.NC_DRAW_NUM,");//22
        sql.append("	NONCONFORM.NC_DRAW_REV,");//23
        sql.append("	NONCONFORM.NC_DATE_PRE,");//24
        sql.append("	NONCONFORM.NC_DATE_CLS,");//25
        sql.append("	NONCONFORM.NC_SERIALS,");//26
        sql.append("	NONCONFORM.NC_BUYER,");//27
        sql.append("	NONCONFORM.NC_COMMODITY,");//28
        sql.append("	NONCONFORM.NC_CONTRACT,");//29
        sql.append("	NONCONFORM.NC_PROJECT,");//30
        sql.append("	NONCONFORM.NC_PRIORITY,");//31
        sql.append("	NONCONFORM.NC_REV,");//32
        sql.append("	NONCONFORM.MOD_LINK_FROM,");//33
        sql.append("	NONCONFORM.NC_PROGRAMCODE,");//34
        sql.append("	NONCONFORM.NC_LOCATION,");//35
        sql.append("	NONCONFORM.PATTERN_FORMAT,");//36
        sql.append("	NONCONFORM.NC_DATE_CCA,");//37
        sql.append("	NONCONFORM.NC_FACTORY_CODE,");//38
        sql.append("	NONCONFORM.NC_PN_REV,");//39
        sql.append("	NONCONFORM.SUPPLIER_RATE_QTY,");//40
        sql.append("	NONCONFORM.TYPE_SR_CLASS,");//41
        sql.append("	NONCONFORM.NC_FAIL_CHAIN,");//42
        sql.append("	NONCONFORM.NC_FAIL_CHAIN_LVL,");//43
        sql.append("	NONCONFORM.NC_REFERENCE_DOC,");//44
        sql.append("	NONCONFORM.EDIT_SERIALS,");//45
        sql.append("	NONCONFORM.NC_DATE_APPR,");//46
        sql.append("	NONCONFORM.WHO_MODIFIED,");//47
        sql.append("	NONCONFORM.DATE_MODIFIED,");//48
        sql.append("	NONCONFORM.OPERATION_CODE,");//49
        sql.append("	NONCONFORM.MANUFACTURER,");//50
        sql.append("	NONCONFORM.MOD_LINK_BROKEN,");//51
        sql.append("	NONCONFORM.DUE_DATE,");//52
        sql.append("	NONCONFORM.POPUP_COMPLETE,");//53
        sql.append("	NONCONFORM.NEXT_ESC_DATE,");//54
        sql.append("	NONCONFORM.LAST_ESC_LOGINID,");//55
        sql.append("	NONCONFORM.PLANNER,");//56
        sql.append("	NONCONFORM.PROCESS_CODE,");//57
        sql.append("	NONCONFORM.WORK_CENTER,");//58
        sql.append("	NONCONFORM.BUSINESS_UNIT,");//59
        sql.append("	NONCONFORM.CUSTOMER_NUMBER,");//60
        sql.append("	NONCONFORM.REVISION,");//61
        sql.append("	NONCONFORM.NC_END_ITEM_SN,");//62
        sql.append("	NONCONFORM.APPROVAL_MTSN,");//63
        sql.append("	NONCONFORM.ATTACH_GRP_APPR,");//64
        sql.append("	NONCONFORM.RELEASE_NUM,");//65
        sql.append("	NONCONFORM.LOT_NUMBER,");//66
        sql.append("	NONCONFORM.WORK_ORDER,");//67
        sql.append("	NONCONFORM.ORIGINATING_WORK_ORDER,");//68
        sql.append("	NONCONFORM.NC_MODEL_NUMBER,");//69
        sql.append("	NONCONFORM.FRACAS_IDENTIFIER,");//70
        sql.append("	NONCONFORM.NC_DOCUMENT_PRIORITY,");//71
        sql.append("	NONCONFORM.IS_IDENT_POPUP_REVISED,");//72
        sql.append("	NONCONFORM.IS_APPROVAL_TEXT_REVISED,");//73
        sql.append("	NONCONFORM.IS_APPROVAL_ATTACHMENT_REVISED,");//74
        sql.append("	NONCONFORM.IS_KEY_DATA_MODIFIED,");//75
        sql.append("	NONCONFORM.SITE_CODE,");//76
        sql.append("	NONCONFORM.CUSTOMER_NCNUMBER,");//77
        sql.append("	NONCONFORM.HEAT_CODE,");//78
        sql.append("	NONCONFORM.TRACE_CODE,");//79
        sql.append("	NONCONFORM.TASK_PLAN_COMPLETE,");//80
        sql.append("	NONCONFORM.DM_DOC_REV,");//81
        sql.append("	NONCONFORM.NC_LOT_CONTROLLED,");//82
        sql.append("	NONCONFORM.NC_PART_CRITICALITY,");//83
        sql.append("	NONCONFORM.MFG_PART_NUMBER,");//84
        sql.append("	NONCONFORM.PART_FAMILY,");//85
        sql.append("	NONCONFORM.PRODUCT_GROUP,");//86
        sql.append("	NONCONFORM.PRODUCT_SUBGROUP,");//87
        sql.append("	NONCONFORM.ESCSN,");//88
        sql.append("	NONCONFORM.WORK_SUPERVISOR,");//89
        sql.append("	NONCONFORM.DATE_CHECKED_IN,");//90
        sql.append("	NONCONFORM.DATE_CHECKED_OUT,");//91
        sql.append("	NONCONFORM.DATE_RELEASED,");//92
        sql.append("	NONCONFORM.CHECKED_IN_BY,");//93
        sql.append("	NONCONFORM.CHECKED_OUT_BY,");//94
        sql.append("	NONCONFORM.RELEASED_BY,");//95
        sql.append("	NONCONFORM.PHYS_ACCOUNT_MTSN,");//96
        sql.append("	NONCONFORM.CHECKED_STATUS,");//97
        sql.append("	NONCONFORM.SALES_ORDER_NUMBER,");//98
        sql.append("	NONCONFORM.SALES_ORDER_LINE_NUMBER,");//99
        sql.append("	NONCONFORM.NC_TOOL_NUM,");//100
        sql.append("	NONCONFORM.GT_COMM_REF_NUM,");//101
        sql.append("	NONCONFORM.ASSOC_WORK_ORDER_ADDED,");//102
        sql.append("	NONCONFORM.ASSOC_RECEIVER_ADDED,");//103
        sql.append("	NONCONFORM.STEP_ORDER,");//104
        sql.append("	NONCONFORM.STEP_ORDER_SUB,");//105
        sql.append("	NONCONFORM.NONCONFORM_PK,");//106
        sql.append("	NONCONFORM.PART_EXTENDED_COST,");//107
        sql.append("	NONCONFORM.HOLD_OPERATION_CODE,");//108
        sql.append("	NONCONFORM.HOLD_STEP_ORDER,");//109
        sql.append("	NONCONFORM.HOLD_STEP_ORDER_SUB,");//110
        sql.append("	NONCONFORM.REWORK_OPERATION_CODE,");//111
        sql.append("	NONCONFORM.REWORK_STEP_ORDER,");//112
        sql.append("	NONCONFORM.REWORK_STEP_ORDER_SUB,");//113
        sql.append("	NONCONFORM.BIN_LOCATION_CODE,");//114
        sql.append("	NONCONFORM.HOST_ORGANIZATION,");//115
        sql.append("	NONCONFORM.SPLIT_FROM_NC,");//116
        sql.append("	G_WORK_CENTER.WC_DESC ");//117
        sql.append("    FROM   NONCONFORM");
        sql.append("       LEFT JOIN G_WORK_CENTER ON (G_WORK_CENTER.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT AND G_WORK_CENTER.WORK_CENTER = NONCONFORM.WORK_CENTER) ");    
        sql.append("       WHERE NONCONFORM.BUSINESS_UNIT IN (:businessUnitList) ");
    
        if(!StringHelper.isNullorEmpty(req.getWorkCenterDesc())) {
            if(req.getWorkCenterDesc().contains("%") || req.getWorkCenterDesc().contains("_")) {
                sql.append("AND G_WORK_CENTER.WC_DESC like '" + req.getWorkCenterDesc() + "'");
            } else {
                sql.append("AND G_WORK_CENTER.WC_DESC = '" + req.getWorkCenterDesc() + "'");
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getNcNumber())) {
            if(req.getNcNumber().contains("%") || req.getNcNumber().contains("_")) {
                sql.append("AND NONCONFORM.NCNUMBER like '" + req.getNcNumber() + "'");
            } else {
                sql.append("AND NONCONFORM.NCNUMBER = '" + req.getNcNumber() + "'");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getPartNumber())) {
            if(req.getPartNumber().contains("%") || req.getPartNumber().contains("_")) {
                sql.append("AND NONCONFORM.NC_PN like '" + req.getPartNumber() + "'");
            } else {
                sql.append("AND NONCONFORM.NC_PN = '" + req.getPartNumber() + "'");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getReceiverNumber())) {
            if(req.getReceiverNumber().contains("%") || req.getReceiverNumber().contains("_")) {
                sql.append("AND NONCONFORM.NC_REC_NUM like '" + req.getReceiverNumber() + "'");
            } else {
                sql.append("AND NONCONFORM.NC_REC_NUM = '" + req.getReceiverNumber() + "'");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getWorkOrder())) {
            if(req.getWorkOrder().contains("%") || req.getWorkOrder().contains("_")) {
                sql.append("AND NONCONFORM.WORK_ORDER like '" + req.getWorkOrder() + "'");
            } else {
                sql.append("AND NONCONFORM.WORK_ORDER = '" + req.getWorkOrder() + "'");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getSupplier())) {
            if(req.getSupplier().contains("%") || req.getSupplier().contains("_")) {
                sql.append("AND NONCONFORM.NC_SUPPLIER like '" + req.getSupplier() + "'");
            } else {
                sql.append("AND NONCONFORM.NC_SUPPLIER = '" + req.getSupplier() + "'");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getSummary())) {
            if(req.getSummary().contains("%") || req.getSummary().contains("_")) {
                sql.append("AND NONCONFORM.NC_SUMMARY like '" + req.getSummary() + "'");
            } else {
                sql.append("AND NONCONFORM.NC_SUMMARY = '" + req.getSummary() + "'");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getCommodityCode())) {
            if(req.getCommodityCode().contains("%") || req.getCommodityCode().contains("_")) {
                sql.append("AND NONCONFORM.NC_COMMODITY like '" + req.getCommodityCode() + "'");
            } else {
                sql.append("AND NONCONFORM.NC_COMMODITY = '" + req.getCommodityCode() + "'");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getFactoryCode())) {
            if(req.getFactoryCode().contains("%") || req.getFactoryCode().contains("_")) {
                sql.append("AND NONCONFORM.NC_FACTORY_CODE like '" + req.getFactoryCode() + "'");
            } else {
                sql.append("AND NONCONFORM.NC_FACTORY_CODE = '" + req.getFactoryCode() + "'");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getLocationCode())) {
            if(req.getLocationCode().contains("%") || req.getLocationCode().contains("_")) {
                sql.append("AND NONCONFORM.NC_LOCATION like '" + req.getLocationCode() + "'");
            } else {
                sql.append("AND NONCONFORM.NC_LOCATION = '" + req.getLocationCode() + "'");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getCustomer())) {
            if(req.getCustomer().contains("%") || req.getCustomer().contains("_")) {
                sql.append("AND NONCONFORM.CUSTOMER_NUMBER like '" + req.getCustomer() + "'");
            } else {
                sql.append("AND NONCONFORM.CUSTOMER_NUMBER = '" + req.getCustomer() + "'");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getProcessCode())) {
            if(req.getProcessCode().contains("%") || req.getProcessCode().contains("_")) {
                sql.append("AND NONCONFORM.PROCESS_CODE like '" + req.getProcessCode() + "'");
            } else {
                sql.append("AND NONCONFORM.PROCESS_CODE = '" + req.getProcessCode() + "'");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getWorkCenter())) {
            if(req.getWorkCenter().contains("%") || req.getWorkCenter().contains("_")) {
                sql.append("AND NONCONFORM.WORK_CENTER like '" + req.getWorkCenter() + "'");
            } else {
                sql.append("AND NONCONFORM.WORK_CENTER = '" + req.getWorkCenter() + "'");
            }
        }
        if(req.getDateCreated() != null) {
            sql.append("AND NONCONFORM.NC_DATE_CREAT = :dateCreate" );
        }
        
        if(req.getDateCreatedFrom() != null) {
            sql.append(" AND NONCONFORM.NC_DATE_CREAT  >= :dateCreatedFrom \n");
            if(req.getDateCreatedTo() != null){
                sql.append(" AND NONCONFORM.NC_DATE_CREAT  <= :dateCreatedTo \n");
            } else {
                sql.append(" AND NONCONFORM.NC_DATE_CREAT  <= :dateCreatedFrom \n");
            }
        }
   
        if(req.getDateClosed() != null) {
            sql.append("AND NONCONFORM.NC_DATE_CLS = :dateCls" );
        }
        
        if(req.getDateClosedFrom() != null) {
            sql.append(" AND NONCONFORM.NC_DATE_CLS  >= :dateClosedFrom \n");
            if(req.getDateClosedTo() != null){
                sql.append(" AND NONCONFORM.NC_DATE_CLS  <= :dateClosedTo \n");
            } else {
                sql.append(" AND NONCONFORM.NC_DATE_CLS  <= :dateClosedFrom \n");
            }
        }
        
        if(req.getDateModified() != null) {
            sql.append("AND NONCONFORM.DATE_MODIFIED = :dateMod" );
        }
        
        if(req.getDateModifiedFrom() != null) {
            sql.append(" AND NONCONFORM.DATE_MODIFIED  >= :dateModifiedFrom \n");
            if(req.getDateModifiedTo() != null){
                sql.append(" AND NONCONFORM.DATE_MODIFIED  <= :dateModifiedTo \n");
            } else {
                sql.append(" AND NONCONFORM.DATE_MODIFIED  <= :dateModifiedFrom \n");
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getProject())) {
            if(req.getProject().contains("%") || req.getProject().contains("_")) {
                sql.append("AND NONCONFORM.NC_PROJECT like '" + req.getProject() + "'");
            } else {
                sql.append("AND NONCONFORM.NC_PROJECT = '" + req.getProject() + "'");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getProgramCode())) {
            if(req.getProgramCode().contains("%") || req.getProgramCode().contains("_")) {
                sql.append("AND NONCONFORM.NC_PROGRAMCODE like '" + req.getProgramCode() + "'");
            } else {
                sql.append("AND NONCONFORM.NC_PROGRAMCODE = '" + req.getProgramCode() + "'");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getPartCriticalityCode())) {
            if(req.getPartCriticalityCode().contains("%") || req.getPartCriticalityCode().contains("_")) {
                sql.append("AND NONCONFORM.NC_PART_CRITICALITY like '" + req.getPartCriticalityCode() + "'");
            } else {
                sql.append("AND NONCONFORM.NC_PART_CRITICALITY = '" + req.getPartCriticalityCode() + "'");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getProductGroup())) {
            if(req.getProductGroup().contains("%") || req.getProductGroup().contains("_")) {
                sql.append("AND NONCONFORM.PRODUCT_GROUP like '" + req.getProductGroup() + "'");
            } else {
                sql.append("AND NONCONFORM.PRODUCT_GROUP = '" + req.getProductGroup() + "'");
            }
        }
        if(!isNull(customer) && !customer.isEmpty()) {
            sql.append("AND NONCONFORM.CUSTOMER_NUMBER = :customer \n");
        }
        sql.append("ORDER BY NONCONFORM.NCNUMBER ASC \n");
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnits);
        if(req.getDateCreated() != null) {
            query.setParameter("dateCreate", req.getDateCreated());
        }
        if(req.getDateCreatedFrom() != null) {
            query.setParameter("dateCreatedFrom", req.getDateCreatedFrom());
        }
        if(req.getDateCreatedTo() != null) {
            query.setParameter("dateCreatedTo", dateUtils.addDay(req.getDateCreatedTo(), 1));
        }
        
        if(req.getDateClosed() != null) {
            query.setParameter("dateCls", req.getDateClosed());
        }
        if(req.getDateClosedFrom() != null) {
            query.setParameter("dateClosedFrom", req.getDateClosedFrom());
        }
        if(req.getDateClosedTo() != null) {
            query.setParameter("dateClosedTo", dateUtils.addDay(req.getDateClosedTo(), 1));
        }
        
        if(req.getDateModified() != null) {
            query.setParameter("dateMod", req.getDateModified());
        }
        if(req.getDateModifiedFrom() != null) {
            query.setParameter("dateModifiedFrom", req.getDateModifiedFrom());
        }
        if(req.getDateModifiedTo() != null) {
            query.setParameter("dateModifiedTo", dateUtils.addDay(req.getDateModifiedTo(), 1));
        }
        if(!isNull(customer) && !customer.isEmpty()) {
            query.setParameter("customer", customer);
        }

        List<Object[]> queryList = query.list();
        List<Nonconform> ncList = new ArrayList<>();
        for (Object[] element : queryList) {
            Nonconform nc = new Nonconform();
            nc.setNcsn(((BigDecimal) element[0]).longValue());
            nc.setNcPn((String) element[1]);
            nc.setNcStatus((String) element[2]);
            nc.setNcType((String) element[3]);
            nc.setNcTypeRev((element[4] != null) ? ((BigDecimal) element[4]).longValue() : null);
            nc.setNcSupplier((String) element[5]);
            nc.setNcDateDis((Date) element[6]);
            nc.setNcnumber((String) element[7]);
            nc.setModLinkSn((element[8] != null) ? ((BigDecimal) element[8]).longValue() : null);
            nc.setNcWhoResp((String) element[9]);
            nc.setNcDeptResp((String) element[10]);
            nc.setNcSummary((String) element[11]);
            nc.setNcPnCost((BigDecimal) element[12]);
            nc.setNcQtyNc((BigDecimal) element[13]);
            nc.setNcLotQty((BigDecimal) element[14]);
            nc.setNcQtyInsp((BigDecimal) element[15]);
            nc.setNcDateCreat((Date) element[16]);
            nc.setNcPo((String) element[17]);
            nc.setNcLn((element[18] != null) ? ((BigDecimal) element[18]).longValue() : null);
            nc.setNcRecNum((String) element[19]);
            nc.setNcInspector((String) element[20]);
            nc.setNcSupPn((String) element[21]);
            nc.setNcDrawNum((String) element[22]);
            nc.setNcDrawRev((String) element[23]);
            nc.setNcDatePre((Date) element[24]);
            nc.setNcDateCls((Date) element[25]);
            nc.setNcSerials((String) element[26]);
            nc.setNcBuyer((String) element[27]);
            nc.setNcCommodity((String) element[28]);
            nc.setNcContract((String) element[29]);
            nc.setNcProject((String) element[30]);
            nc.setNcPriority((String) element[31]);
            nc.setNcRev((String) element[32]);
            nc.setModLinkFrom((String) element[33]);
            nc.setNcProgramcode((String) element[34]);
            nc.setNcLocation((String) element[35]);
            nc.setPatternFormat((String) element[36]);
            nc.setNcDateCca((Date) element[37]);
            nc.setNcFactoryCode((String) element[38]);
            nc.setNcPnRev((String) element[39]);
            nc.setSupplierRateQty((element[40] != null) ? ((BigDecimal) element[40]).longValue() : null);
            nc.setTypeSrClass((String) element[41]);
            nc.setNcFailChain((String) element[42]);
            nc.setNcFailChainLvl((element[43] != null) ? ((BigDecimal) element[43]).longValue() : null);
            nc.setNcReferenceDoc((String) element[44]);
            nc.setEditSerials((String) element[45]);
            nc.setNcDateAppr((Date) element[46]);
            nc.setWhoModified((String) element[47]);
            nc.setDateModified((Date) element[48]);
            nc.setOperationCode((String) element[49]);
            nc.setManufacturer((String) element[50]);
            nc.setModLinkBroken((String) element[51]);
            nc.setDueDate((Date) element[52]);
            nc.setPopupComplete((String) element[53]);
            nc.setNextEscDate((Date) element[54]);
            nc.setLastEscLoginid((String) element[55]);
            nc.setPlanner((String) element[56]);
            nc.setProcessCode((String) element[57]);
            nc.setWorkCenter((String) element[58]);
            nc.setBusinessUnit((String) element[59]);
            nc.setCustomerNcnumber((String) element[60]);
            nc.setRevision(((BigDecimal) element[61]).longValue());
            nc.setNcEndItemSn((String) element[62]);
            nc.setApprovalMtsn((element[63] != null) ? ((BigDecimal) element[63]).longValue() : null);
            nc.setAttachGrpAppr((element[64] != null) ? ((BigDecimal) element[64]).longValue() : 0);
            nc.setReleaseNum((element[65] != null) ? ((BigDecimal) element[65]).longValue() : null);
            nc.setLotNumber((String) element[66]);
            nc.setWorkOrder((String) element[67]);
            nc.setOriginatingWorkOrder((String) element[68]);
            nc.setNcModelNumber((String) element[69]);
            nc.setFracasIdentifier((String) element[70]);
            nc.setNcDocumentPriority((String) element[71]);
            nc.setIsIdentPopupRevised((String) element[72]);
            nc.setIsApprovalTextRevised((String) element[73]);
            nc.setIsApprovalAttachmentRevised((String) element[74]);
            nc.setIsKeyDataModified((String) element[75]);
            nc.setSiteCode((String) element[76]);
            nc.setCustomerNcnumber((String) element[77]);
            nc.setHeatCode((String) element[78]);
            nc.setTraceCode((String) element[79]);
            nc.setTaskPlanComplete((String) element[80]);
            nc.setDmDocRev((String) element[81]);
            nc.setNcLotControlled((String) element[82]);
            nc.setNcPartCriticality((String) element[83]);
            nc.setMfgPartNumber((String) element[84]);
            nc.setPartFamily((String) element[85]);
            nc.setProductGroup((String) element[86]);
            nc.setProductSubgroup((String) element[87]);
            nc.setEscsn((element[88] != null) ? ((BigDecimal) element[88]).longValue() : null);
            nc.setWorkSupervisor((String) element[89]);
            nc.setDateCheckedIn((Date) element[90]);
            nc.setDateCheckedOut((Date) element[91]);
            nc.setDateReleased((Date) element[92]);
            nc.setCheckedInBy((String) element[93]);
            nc.setCheckedOutBy((String) element[94]);
            nc.setReleasedBy((String) element[95]);
            nc.setPhysAccountMtsn((element[96] != null) ? ((BigDecimal) element[96]).longValue() : null);
            nc.setCheckedStatus((String) element[97]);
            nc.setSalesOrderNumber((String) element[98]);
            nc.setSalesOrderLineNumber((String) element[99]);
            nc.setNcToolNum((String) element[100]);
            nc.setGtCommRefNum((String) element[101]);
            nc.setAssocWorkOrderAdded((String) element[102]);
            nc.setAssocReceiverAdded((String) element[103]);
            nc.setStepOrder((element[104] != null) ? ((BigDecimal) element[104]).longValue() : null);
            nc.setStepOrderSub((element[105] != null) ? ((BigDecimal) element[105]).longValue() : null);
            nc.setNonconformPk(((BigDecimal) element[106]).longValue());
            nc.setPartExtendedCost((BigDecimal) element[107]);
            nc.setHoldOperationCode((String) element[108]);
            nc.setHoldStepOrder((element[109] != null) ? ((BigDecimal) element[109]).longValue() : null);
            nc.setHoldStepOrderSub((element[110] != null) ? ((BigDecimal) element[110]).longValue() : null);
            nc.setReworkOperationCode((String) element[111]);
            nc.setReworkStepOrder((element[112] != null) ? ((BigDecimal) element[112]).longValue() : null);
            nc.setReworkStepOrderSub((element[113] != null) ? ((BigDecimal) element[113]).longValue() : null);
            nc.setBinLocationCode((String) element[114]);
            nc.setHostOrganization((String) element[115]);
            nc.setSplitFromNc((String) element[116]);
            nc.setWorkCenterDesc((String) element[117]);
            ncList.add(nc);
        }
        return ncList;
    }
    
    public List<NcMultipleReceivers> getNcMultipleReceivers(long ncsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<NcMultipleReceivers> ncReceiversRecords = queryList(NcMultipleReceivers.class, conditions, session);
        return ncReceiversRecords;
    }

    
    public void deleteNcMutipleReceiversRecord(NcMultipleReceivers ncReceiverRecord) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            session.delete(ncReceiverRecord);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    
    public void writeNcMutipleReceiverRecord(NcMultipleReceivers ncReceiverRecord, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            if(isNewRecord) {
                session.save(ncReceiverRecord);
            } else {
                session.update(ncReceiverRecord);
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    public List<NcMultipleReceivers> getNcMultipleReceiversList(long ncsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcMultipleReceivers> criteria = builder.createQuery(NcMultipleReceivers.class);
        Root<NcMultipleReceivers> root = criteria.from(NcMultipleReceivers.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("ncsn"), ncsn));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        List<NcMultipleReceivers> response = session.createQuery(criteria).getResultList();
        return response;
    }
    
    public List<NcMutipleReceiversResponseDTO> getNcMultipleAssociatedReceivers(long ncsn, String businessUnit) throws Exception {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("  SELECT NC_MULTIPLE_RECEIVERS.NCSN,\n"
                + "         NC_MULTIPLE_RECEIVERS.RECEIVER_NUM,\n"
                + "         NC_MULTIPLE_RECEIVERS.PO_NUMBER,\n"
                + "         NC_MULTIPLE_RECEIVERS.LINE_NUMBER,\n"
                + "         NC_MULTIPLE_RECEIVERS.BUSINESS_UNIT,\n"
                + "         NC_MULTIPLE_RECEIVERS.NC_MULTIPLE_RECEIVERS_PK,\n"
                + "         NC_MULTIPLE_RECEIVERS.ADDED_RECEIVER_QTY,\n"
                + "         NC_MULTIPLE_RECEIVERS.RELEASE_NUM,\n"
                + "         RI_RECORD.PART_NUMBER,\n"
                + "         RI_RECORD.SUPPLIER,\n"
                + "         RI_RECORD.INSP_BY,\n"
                + "         RI_RECORD.WDS_PROJECT,\n"
                + "         RI_RECORD.DATE_REC,\n"
                + "         RI_RECORD.DATE_INSP,\n"
                + "         RI_RECORD.DUE_DATE,\n"
                + "         RI_RECORD.DATE_COMPLETED,\n"
                + "         RI_RECORD.LOT_QTY, \n"
                + "         RI_RECORD.SITE_CODE \n"
                + "    FROM NC_MULTIPLE_RECEIVERS LEFT JOIN RI_RECORD \n"
                + "    ON (RI_RECORD.RECEIVER_NUM = NC_MULTIPLE_RECEIVERS.RECEIVER_NUM)\n"
                + "         AND (RI_RECORD.BUSINESS_UNIT = NC_MULTIPLE_RECEIVERS.BUSINESS_UNIT)\n"
                + "   WHERE (NC_MULTIPLE_RECEIVERS.NCSN = :ncsn)\n"
                + "         AND (NC_MULTIPLE_RECEIVERS.BUSINESS_UNIT = :businessUnit)\n"
                + "ORDER BY NC_MULTIPLE_RECEIVERS.RECEIVER_NUM");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        //Set up the sql bindings:
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("ncsn", ncsn);
        List<Object[]> resultList = query.list();
        List<NcMutipleReceiversResponseDTO> response = new ArrayList();
        for(Object[] element : resultList) {
            NcMutipleReceiversResponseDTO record = new NcMutipleReceiversResponseDTO(element);
            response.add(record);
        }
        return response;

    }

//    public List<GWorkOrders> getAssociatedWorkOrders(long ncsn, String businessUnit){
    public List<NcMultipleWorkOrders> getNcMultipleWorkOrdersList(long ncsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcMultipleWorkOrders> criteria = builder.createQuery(NcMultipleWorkOrders.class);
        Root<NcMultipleWorkOrders> root = criteria.from(NcMultipleWorkOrders.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("ncsn"), ncsn));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        List<NcMultipleWorkOrders> response = session.createQuery(criteria).getResultList();
        return response;
    }
    
    public List<NcAssocWorkOrder> getAssociatedWorkOrders(Long ncsn, String businessUnit, String parentBu) {
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = null;
        StringBuilder sql = new StringBuilder(2048);
        List<NcAssocWorkOrder> ncAssocWorkOrderList = new ArrayList();

        sql.append("select gwo.WORK_ORDER, gwo.PART_NUMBER, gwo.PART_REVISION, \n");
        sql.append("gwo.ORDER_QTY, gwo.PROJECT, gwo.PLANNER, gwo.SUBJOB_NUM, \n");
        sql.append("gwo.CUSTOMER_ID, gwo.ACCT_CLASS_CODE, gwo.WORK_ORDER_TYPE, \n");
        sql.append("gwo.WO_OFFSET, gwo.WO_PRIORITY, gwo.WORK_SUPERVISOR, \n");
        sql.append("gwo.ADDDATE, gwo.JOBDATE, gwo.SCH_COMPLETE_DATE, \n");
        sql.append("gwo.BUSINESS_UNIT, nmwo.ADDED_WO_QTY \n");
        sql.append("from nc_multiple_work_orders nmwo \n");
        sql.append("left join g_work_orders gwo on gwo.work_order = nmwo.work_order and gwo.business_unit in (:BU,:MBU) \n");
        sql.append("where nmwo.ncsn = :ncsn \n");
        sql.append("and nmwo.business_unit = :BU \n");

        query = session.createNativeQuery(sql.toString());
        query.setParameter("ncsn", ncsn);
        query.setParameter("BU", businessUnit);
        query.setParameter("MBU", parentBu);

        List<Object[]> queryResponse = query.list();
        if(!queryResponse.isEmpty()) {
            for(Object[] queryRow : queryResponse) {
                ncAssocWorkOrderList.add(new NcAssocWorkOrder(queryRow));
            }
        }
        return ncAssocWorkOrderList;
    }

    public void updateNcMultipleWorkOrders(List<NcMultipleWorkOrders> deletionList, List<NcMultipleWorkOrders> insertionList) throws Exception {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        NativeQuery query = null;
        StringBuilder sql = new StringBuilder(2048);
        sql.append("delete from nc_multiple_work_orders where ncsn = :ncsn \n");
        sql.append("and business_unit = :bu and work_order = :wo ");
        query = session.createNativeQuery(sql.toString());

        try {
            insertionList.forEach((workOrder) -> {
                session.save(workOrder);
            });

            for(NcMultipleWorkOrders workOrder : deletionList) {
                query.setParameter("ncsn", workOrder.getNcsn());
                query.setParameter("wo", workOrder.getWorkOrder());
                query.setParameter("bu", workOrder.getBusinessUnit());
                query.executeUpdate();
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    public void deleteNcSerialMasterCascading(long ncsn, String loginid, String businessUnit, List<NcSerialMaster> serialMasterList, BigDecimal totalOrderQtyToRemove) throws Exception {
        // Lots of things need to occur, so wrapping this all in 1 transaction
        // so we can effectively commit / rollback the entire transaction

        long serialCnt = serialMasterList.size();
        if(serialCnt > 0) {
            Session session = sessionFactory.openSession();
            Transaction tx = session.beginTransaction();
            tx.setTimeout(10000);
            long createCnt = 0L;
            long dispCnt = 0L;
            long clsCnt = 0L;

            String sqlNcSeralCreate = " DELETE from NC_SERIAL_CREATE\n"
                    + " WHERE (NCSN = :ncsn )\n"
                    + " AND (BUSINESS_UNIT = :businessUnit )\n"
                    + " AND (NC_TRANSACT_SN = :ntsn)";
            NativeQuery queryCreate = session.createNativeQuery(sqlNcSeralCreate);

            String sqlNcSeralDisp = " DELETE from NC_SERIAL_DISP\n"
                    + " WHERE (NCSN = :ncsn )\n"
                    + " AND (BUSINESS_UNIT = :businessUnit )\n"
                    + " AND (NC_TRANSACT_SN = :ntsn)";
            NativeQuery queryDisp = session.createNativeQuery(sqlNcSeralDisp);

            String sqlNcSeralCls = " DELETE from NC_SERIAL_CLS\n"
                    + " WHERE (NCSN = :ncsn )\n"
                    + " AND (BUSINESS_UNIT = :businessUnit )\n"
                    + " AND (NC_TRANSACT_SN = :ntsn)";
            NativeQuery queryCls = session.createNativeQuery(sqlNcSeralCls);

            try {
                // 1st step, remove all of the serial numbers
                for(NcSerialMaster serialMaster : serialMasterList) {
                    deleteNcSerialMaster(serialMaster);

                    queryCreate.setParameter("businessUnit", businessUnit);
                    queryCreate.setParameter("ncsn", ncsn);
                    queryCreate.setParameter("ntsn", serialMaster.getNcTransactSn());
                    createCnt = createCnt + queryCreate.executeUpdate();

                    queryDisp.setParameter("businessUnit", businessUnit);
                    queryDisp.setParameter("ncsn", ncsn);
                    queryDisp.setParameter("ntsn", serialMaster.getNcTransactSn());
                    dispCnt = dispCnt + queryDisp.executeUpdate();

                    queryCls.setParameter("businessUnit", businessUnit);
                    queryCls.setParameter("ncsn", ncsn);
                    queryCls.setParameter("ntsn", serialMaster.getNcTransactSn());
                    clsCnt = clsCnt + queryCls.executeUpdate();
                }

                Nonconform nonconform = getNonconformance(ncsn, businessUnit);
                BigDecimal newCount = nonconform.getNcLotQty().subtract(totalOrderQtyToRemove);
                nonconform.setNcLotQty(newCount);
                if(nonconform.getNcQtyInsp() != null) {
                newCount = nonconform.getNcQtyInsp().subtract(BigDecimal.valueOf(serialCnt));
                nonconform.setNcQtyInsp(newCount);
                }
                newCount = nonconform.getNcQtyNc().subtract(BigDecimal.valueOf(serialCnt));
                nonconform.setNcQtyNc(newCount);

                NonconformHist ncHist = new NonconformHist();
                session.update(nonconform);
                BeanUtils.copyProperties(nonconform, ncHist); //lgh: copying after main table save
                session.save(ncHist);

                if(createCnt > 0) {
                    List<Ncline> ncLines = getNclines(ncsn, businessUnit);
                    List<QueryCondition> conditions = new ArrayList<>();
                    ncLines.forEach((ncLine) -> {
                        NclineHist nclineHist = new NclineHist();
                        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
                        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
                        conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", ncLine.getNcLetter()));
                        long cntCreate = queryList(NcSerialCreate.class, conditions, session).size();
                        if (ncLine != null && ncLine.getLineQty() != null && (ncLine.getLineQty().compareTo(BigDecimal.ZERO) > 0) &&
                                        (cntCreate > ncLine.getLineQty().longValue())) {
                            ncLine.setLineQty(BigDecimal.valueOf(cntCreate));
                            ncLine.setRevision(ncLine.getRevision() + 1);
                            ncLine.setLoginid(loginid);
                            ncLine.setNdate(dateUtils.getCurrentUTCDate());
                            session.update(ncLine);
                            BeanUtils.copyProperties(ncLine, nclineHist);
                            session.save(nclineHist);
                        }
                    });
                }

                if(dispCnt > 0) {
                    List<NclineD> ncLinesD = getNclinesD(ncsn, businessUnit);
                    List<QueryCondition> conditions = new ArrayList<>();
                    ncLinesD.forEach((ncLineD) -> {
                        NclineDHist nclineDHist = new NclineDHist();
                        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
                        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
                        conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", ncLineD.getNcLetter()));
                        conditions.add(new QueryCondition(ConditionType.EQ, "lineNumber", ncLineD.getLineNumber()));
                        long cntDisp = queryList(NcSerialDisp.class, conditions, session).size();
                        if (ncLineD != null && ncLineD.getLineQty() != null && (ncLineD.getLineQty().compareTo(BigDecimal.ZERO) > 0) &&
                                        (cntDisp != ncLineD.getLineQty().longValue())) {
                            ncLineD.setLineQty(BigDecimal.valueOf(cntDisp));
                            ncLineD.setRevision(ncLineD.getRevision() + 1);
                            ncLineD.setLoginid(loginid);
                            ncLineD.setNdate(dateUtils.getCurrentUTCDate());
                            session.update(ncLineD);
                            BeanUtils.copyProperties(ncLineD, nclineDHist);
                            session.save(nclineDHist);
                        }
                    });
                }

                if(clsCnt > 0) {
                    List<NclineCls> ncLinesCls = getNclinesCls(ncsn, businessUnit);
                    List<QueryCondition> conditions = new ArrayList<>();
                    ncLinesCls.forEach((ncLineCls) -> {
                        NclineClsHist nclineClsHist = new NclineClsHist();
                        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
                        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
                        conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", ncLineCls.getNcLetter()));
                        conditions.add(new QueryCondition(ConditionType.EQ, "lineNumber", ncLineCls.getLineNumber()));
                        long cntCls = queryList(NcSerialCls.class, conditions, session).size();
                        if (ncLineCls != null && ncLineCls.getLineQty() != null && (ncLineCls.getLineQty().compareTo(BigDecimal.ZERO) > 0) &&
                                        (cntCls != ncLineCls.getLineQty().longValue())) {
                            ncLineCls.setLineQty(BigDecimal.valueOf(cntCls));
                            ncLineCls.setRevision(ncLineCls.getRevision() + 1);
                            ncLineCls.setLoginid(loginid);
                            ncLineCls.setNdate(dateUtils.getCurrentUTCDate());
                            session.update(ncLineCls);
                            BeanUtils.copyProperties(ncLineCls, nclineClsHist);
                            session.save(nclineClsHist);
                        }
                    });
                }

                tx.commit();
                session.close();
            } catch (Exception e) {
                tx.rollback();
                session.close();
                throw e;
            }
        }
    }

    public void insertNcSerialMasterCascading(long ncsn, String businessUnit, String loginId, List<NcSerialMaster> serialMasterList, List<String> selectedNcLetterLines, BigDecimal totalOrderQtyToAdd, String workOrder) throws Exception {
        Session session = sessionFactory.getCurrentSession();

        try {
            BigDecimal transQty = BigDecimal.ZERO;

            // TWJ-1739: Get all next IDs at once to speed up the create process when the serial quantity is very large
            // This avoids opening 6045+ database connections (one per serial)
            ZNextId transactNext = getNext("NC_SERIAL_MASTER", businessUnit, "NC_TRANSACT_SN", serialMasterList.size());
            long zId = transactNext.getNextId();

            int counter = 0;
            for(NcSerialMaster serialMaster : serialMasterList) {
                serialMaster.setNcTransactSn(zId);
                zId--;
                transQty = transQty.add(serialMaster.getQuantity());
                session.save(serialMaster);

                // Batch processing: flush and clear session every 50 records to prevent memory issues
                if(++counter % 50 == 0) {
                    session.flush();
                    session.clear();
                }
            }
            // Final flush for remaining records
            session.flush();
            session.clear();

            Nonconform nonconform = getNonconformance(ncsn, businessUnit);
            BigDecimal newCount = nonconform.getNcLotQty().add(totalOrderQtyToAdd);
            nonconform.setNcLotQty(newCount);
            /**
             * 01/04/2019 : The following logic seems to be wrong based on discussion with predrag.
             * We are adding the serial master quantity to quantity inspected and this is what predrag 
             * feels as wrong since the inspected quantity value can be different.
             * Also, there is a NPE because the NCQtyInsp is NULL and we are adding a transqty to it.
             */
            //newCount = nonconform.getNcQtyInsp().add(transQty);
            //nonconform.setNcQtyInsp(newCount);
            newCount = nonconform.getNcQtyNc().add(transQty);
            nonconform.setNcQtyNc(newCount);
            nonconform.setWorkOrder(workOrder);
            session.update(nonconform);

            NonconformHist ncHist = new NonconformHist();
            BeanUtils.copyProperties(nonconform, ncHist); //lgh: copying after main table save
            session.save(ncHist);

            for(String ncLetter : selectedNcLetterLines) {
                Ncline ncLine = getNcline(ncsn, ncLetter, businessUnit);
                if(!isNull(ncLine)) {
                    BigDecimal lineQtyToAdd = BigDecimal.ZERO;
                    int createCounter = 0;
                    for(NcSerialMaster element : serialMasterList) {
                        NcSerialCreate ncSerialCreate = new NcSerialCreate();
                        ncSerialCreate.setBusinessUnit(ncLine.getBusinessUnit());
                        ncSerialCreate.setNcLetter(ncLine.getNcLetter());
                        ncSerialCreate.setNcTransactSn(element.getNcTransactSn());
                        ncSerialCreate.setNcsn(ncsn);
                        ncSerialCreate.setQuantity(element.getQuantity());
                        session.save(ncSerialCreate);
                        lineQtyToAdd = lineQtyToAdd.add(ncSerialCreate.getQuantity());

                        // Batch processing: flush and clear session every 50 records
                        if(++createCounter % 50 == 0) {
                            session.flush();
                            session.clear();
                            // Re-attach ncLine after clear to avoid detached entity exception
                            ncLine = getNcline(ncsn, ncLetter, businessUnit);
                        }
                    }
                    // Flush remaining records before updating ncLine
                    session.flush();
                    ncLine.setLineQty(ncLine.getLineQty().add(lineQtyToAdd));
                    ncLine.setDefectQty(ncLine.getDefectQty().add(lineQtyToAdd));
                    ncLine.setRevision(ncLine.getRevision() + 1);
                    ncLine.setLoginid(loginId);
                    ncLine.setNdate(dateUtils.getCurrentUTCDate());
                    session.update(ncLine);

                    /** Addressing NC Serial Disp Updates **/
                    List<NclineD> ncLinesD = getNclinesD(session, ncsn, businessUnit, ncLetter);
                    if(ncLinesD != null && ncLinesD.size() > 0) {
                        for(NclineD ncLineD : ncLinesD) {
                            if(("T".equals(ncLineD.getIsLetterDeleted()))|| (ncLineD.getLineQty().compareTo(BigDecimal.ZERO) <= 0)) {
                                continue;
                            }
                            lineQtyToAdd = BigDecimal.ZERO;
                            int dispCounter = 0;
                            for(NcSerialMaster element : serialMasterList) {
                                NcSerialDisp ncSerialDisp = new NcSerialDisp();
                                ncSerialDisp.setBusinessUnit(ncLineD.getBusinessUnit());
                                ncSerialDisp.setNcLetter(ncLineD.getNcLetter());
                                ncSerialDisp.setLineNumber(ncLineD.getLineNumber());
                                ncSerialDisp.setNcTransactSn(element.getNcTransactSn());
                                ncSerialDisp.setNcsn(ncsn);
                                ncSerialDisp.setQuantity(element.getQuantity());
                                session.save(ncSerialDisp);
                                lineQtyToAdd = lineQtyToAdd.add(ncSerialDisp.getQuantity());

                                // Batch processing: flush and clear session every 50 records
                                if(++dispCounter % 50 == 0) {
                                    session.flush();
                                    session.clear();
                                    // Re-attach ncLineD after clear to avoid detached entity exception
                                    ncLineD = (NclineD) session.get(NclineD.class, ncLineD.getNclineDPk());
                                }
                            }
                            // Flush remaining records before updating ncLineD
                            session.flush();
                            ncLineD.setLineQty(ncLineD.getLineQty().add(lineQtyToAdd));
                            ncLineD.setRevision(ncLineD.getRevision() + 1);
                            ncLineD.setLoginid(loginId);
                            ncLineD.setNdate(dateUtils.getCurrentUTCDate());
                            session.update(ncLineD);
                        }
                    }
                }
            }

        } catch (Exception e) {
            throw e;
        }

    }

    public BigDecimal getNonconformanceQtyTotalForLinkedNC(String businessUnit, String moduleLinkFrom, Long moduleLinkSN) {
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = null;
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT \n"
                + " SUM (NONCONFORM.NC_QTY_NC) \n"
                + " FROM NONCONFORM\n"
                + " WHERE NONCONFORM.BUSINESS_UNIT = :businessUnit \n"
                + " AND NONCONFORM.MOD_LINK_SN = :moduleLinkSN \n"
                + " AND NONCONFORM.MOD_LINK_FROM = :moduleLinkFrom \n"
                + " AND NONCONFORM.NC_STATUS <> 'VD' \n"
                + " GROUP BY NONCONFORM.MOD_LINK_SN, NONCONFORM.MOD_LINK_FROM ");

        query = session.createNativeQuery(sql.toString());
        query.setParameter("moduleLinkSN", moduleLinkSN);
        query.setParameter("moduleLinkFrom", moduleLinkFrom);
        query.setParameter("businessUnit", businessUnit);

        Object result = (Number)query.uniqueResult();
        BigDecimal sumOfNcQty = new BigDecimal(((result == null) ? "0" : result.toString()));

        return sumOfNcQty;

    }

    public Long getTotalLinkedNC(String businessUnit, String moduleLinkFrom, Long moduleLinkSN) {
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = null;
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT \n"
                + " count(*) \n"
                + " FROM NONCONFORM\n"
                + " WHERE NONCONFORM.BUSINESS_UNIT = :businessUnit \n"
                + " AND NONCONFORM.MOD_LINK_SN = :moduleLinkSN \n"
                + " AND NONCONFORM.MOD_LINK_FROM = :moduleLinkFrom \n"
                + " AND NONCONFORM.NC_STATUS <> 'VD' ");

        query = session.createNativeQuery(sql.toString());
        query.setParameter("moduleLinkSN", moduleLinkSN);
        query.setParameter("moduleLinkFrom", moduleLinkFrom);
        query.setParameter("businessUnit", businessUnit);

        Long openLinkedNcQty = ((Number) query.uniqueResult()).longValue();
        return openLinkedNcQty;
    }

    
    public List<NcSerialMaster> getNcPerSerials(String serialNum, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "sn", serialNum));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<NcSerialMaster> result = queryList(NcSerialMaster.class, conditions, session);
        return result;
    }
    
    public List<NcSerialMaster> getNcPerSerials(List<String> serialNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "sn", serialNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<NcSerialMaster> result = queryList(NcSerialMaster.class, conditions, session);
        return result;
    }
    
    public List<Nonconform> getNonconformList(List<Long> ncsn, String businessUnits) {
        List<Nonconform> ncList = new ArrayList<>();
        if(ncsn != null && !ncsn.isEmpty() && businessUnits != null) {
            Session session = sessionFactory.getCurrentSession();
            List<String> excludedStatusList = new ArrayList<>();
            excludedStatusList.add("VD");
            StringBuilder sql = new StringBuilder(2048);

            sql.append("SELECT NONCONFORM.* \n");
            sql.append("FROM NONCONFORM \n");
            sql.append("WHERE NC_STATUS not in (:excludedStatusList) \n");
            sql.append(" AND " + getInClause("ncsn", ncsn));
            sql.append(" AND BUSINESS_UNIT = :businessUnit \n");

            NativeQuery query = session.createNativeQuery(sql.toString());

            query.setParameterList("excludedStatusList", excludedStatusList);
            query.setParameter("businessUnit", businessUnits);

            query.addEntity(Nonconform.class);

            ncList = query.getResultList();
        }
        return ncList;
    }
    
    public List<NcTaskCode> getTaskCodeList(List<String> businessUnitList, FindFormTaskCodeListRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();

        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        if(!StringHelper.isNullorEmpty(req.getTaskCode())) {
            if(req.getTaskCode().contains("%") || req.getTaskCode().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "taskCode", req.getTaskCode()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "taskCode", req.getTaskCode()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getTaskDesc())) {
            if(req.getTaskDesc().contains("%") || req.getTaskDesc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "taskDesc", req.getTaskDesc()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "taskDesc", req.getTaskDesc()));
            }
        }

        if(!StringHelper.isNullorEmpty(req.getSkillLevel())) {
            if(req.getSkillLevel().contains("%") || req.getSkillLevel().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "skillLevel", req.getSkillLevel()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "skillLevel", req.getSkillLevel()));
            }
        }
        List<OrderCondition> orders = new ArrayList<>();
		orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "taskCode"));
        List<NcTaskCode> taskCodes = queryList(NcTaskCode.class, conditions, orders, session);

        return taskCodes;
    }

    
    public List<NcProgramToLogin> getProgramToNCRRelation(List<String> businessUnitList, String programCode) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "programCode", programCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(NcProgramToLogin.class, conditions, session);
    }

    
    public List<NcProLog> getProjectToNCRRelation(List<String> businessUnitList, String project) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncProject", project));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(NcProLog.class, conditions, session);
    }
    
    public List<String> getProjectToNCRRelation(String project, String loginId, GBusinessUnit businessUnit){
        List<String> response = new ArrayList<>();
        AcIdsBum userBuInfo = businessUnitDAO.getAcIdsBum( loginId, businessUnit.getBusinessUnit() );
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 2048 );

        sb.append(" SELECT NC_PRO_LOG.LOGINID, NC_PRO_LOG.NC_PROJECT, G_PROJECT.USE_PROJ_MRB_APPR \n"
                + " FROM NC_PRO_LOG \n"
                + " LEFT JOIN G_PROJECT ON (G_PROJECT.PROJECT = NC_PRO_LOG.NC_PROJECT AND G_PROJECT.BUSINESS_UNIT = NC_PRO_LOG.BUSINESS_UNIT) \n"
                + " WHERE G_PROJECT.BUSINESS_UNIT = :businessUnit \n"
                + " AND G_PROJECT.USE_PROJ_MRB_APPR = 'T' \n"); 
        
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sb.append(" AND SUBSTRING(G_PROJECT.PROJECT, 1, " + businessUnit.getSigNumOfPrjCh() + ") LIKE SUBSTRING( '" + project + "', 1, " + businessUnit.getSigNumOfPrjCh() + ") \n"
                + " AND (SUBSTRING(G_PROJECT.PROJECT, 1, " + businessUnit.getSigNumOfPrjCh() + ") ");
        } else {
            sb.append(" AND SUBSTR(G_PROJECT.PROJECT, 1, " + businessUnit.getSigNumOfPrjCh() + ") LIKE SUBSTR( '" + project + "', 1, " + businessUnit.getSigNumOfPrjCh() + ") \n"
                    + " AND (SUBSTR(G_PROJECT.PROJECT, 1, " + businessUnit.getSigNumOfPrjCh() + ") ");
        }
        if(!"A".equals(userBuInfo.getProjectAccess())){
            sb.append(" NOT ");
        }
         if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
        sb.append(" IN (SELECT SUBSTRING(PROJECT, 1, " + businessUnit.getSigNumOfPrjCh() + ") FROM G_PROJECT_ID_REL WHERE LOGINID = :loginId AND BUSINESS_UNIT = :businessUnit)) \n");
         } else {
             sb.append(" IN (SELECT SUBSTR(PROJECT, 1, " + businessUnit.getSigNumOfPrjCh() + ") FROM G_PROJECT_ID_REL WHERE LOGINID = :loginId AND BUSINESS_UNIT = :businessUnit)) \n");
         }
        
//        String projFilteredQuery = projectAccess.CreateProjectSQL("G_PROJECT", userBuInfo.getProjectAccess(), loginId, businessUnit.getBusinessUnit(), businessUnit.getSigNumOfPrjCh(), "T");
//        sb.append(projFilteredQuery);
        
        NativeQuery query = session.createNativeQuery( sb.toString() );       
        query.setParameter("businessUnit", businessUnit.getBusinessUnit());
        query.setParameter("loginId", loginId);
        
        
        List<Object[]> qlist = query.list();
        
        for ( Object item[] : qlist ) {
            response.add( (String) item[0] );
        }
        
        return response;
    }

    public List<NcKeyDataDTO> getNcKeyData(long ncsn, List<String> businessUnitList) {
        List<NcKeyDataDTO> response = new ArrayList<>();
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
            conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
            List<NcSerialMaster> ncSerialMasters = queryList(NcSerialMaster.class, conditions, session);
            for(NcSerialMaster ncSerialMaster : ncSerialMasters) {
                boolean isFromHost = false;
//                boolean found = false;
                if("IP".equals(ncSerialMaster.getModLinkFrom())) {
                    conditions = new ArrayList<>();
                    conditions.add(new QueryCondition(ConditionType.EQ, "serialNum", ncSerialMaster.getSn()));
                    conditions.add(new QueryCondition(ConditionType.EQ, "childNcsn", ncsn));
                    conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
                    IpTransact ipTransact = querySingle(session, IpTransact.class, conditions);
                    if(ipTransact != null) {
                        conditions = new ArrayList<>();
                        conditions.add(new QueryCondition(ConditionType.EQ, "ipsn", ipTransact.getIpsn()));
                        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
                        IpRecord ipRecord = querySingle(session, IpRecord.class, conditions);
                        if(ipRecord != null) {
                            isFromHost = "T".equals(ipRecord.getSerializedFrmHst());
                        }
//                        found = true;
                    }
                } else if("RI".equals(ncSerialMaster.getModLinkFrom())) {
                    conditions = new ArrayList<>();
                    conditions.add(new QueryCondition(ConditionType.EQ, "beginningSn", ncSerialMaster.getSn()));
                    conditions.add(new QueryCondition(ConditionType.EQ, "riNcsn", ncsn));
                    conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
                    RiTransact riTransact = querySingle(session, RiTransact.class, conditions);
                    if(riTransact != null) {
                        conditions = new ArrayList<>();
                        conditions.add(new QueryCondition(ConditionType.EQ, "receiverNum", riTransact.getReceiverNum()));
                        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
                        RiRecord riRecord = querySingle(session, RiRecord.class, conditions);
                        if(riRecord != null) {
                            isFromHost = isFromHost || "T".equals(riRecord.getFromHost());
                        }
//                        found = true;
                    }
                }
//                cr = session.createCriteria(SnTransHist.class);
//                cr.add(Restrictions.eq("serialnum", ncSerialMaster.getSn()));
//                cr.add(Restrictions.eq("ncsn", ncsn));
//                cr.add(Restrictions.in("businessUnit", businessUnitList));
//                SnTransHist snTransHist = (SnTransHist)cr.uniqueResult();
//                if(snTransHist != null) {
//                    found = true;
//                }
                NcKeyDataDTO keyData = new NcKeyDataDTO();
                keyData.setFromHost(isFromHost);
                keyData.setNcsn(ncsn);
                keyData.setSerialNum(ncSerialMaster.getSn());
                keyData.setDateCode(ncSerialMaster.getDateCode());
                keyData.setHeatCode(ncSerialMaster.getHeatCode());
                keyData.setLotCode(ncSerialMaster.getLotCode());
                keyData.setTraceCode(ncSerialMaster.getTraceCode());
                response.add(keyData);
            }
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
        return response;
    }

    public BaseDTO updateNcKeyData(List<NcKeyDataUpdateDTO> updates, List<String> businessUnitList, String loginId) {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            List<QueryCondition> conditions;
            long ncsn = -1;

            for(NcKeyDataUpdateDTO update : updates) {
                ncsn = update.getNcsn();
                conditions = new ArrayList<>();
                conditions.add(new QueryCondition(ConditionType.EQ, "sn", update.getOldSerialNum()));
                conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", update.getNcsn()));
                conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
                if(queryList(NcSerialMaster.class, conditions, session).size() != 1) {
                    response.setMessage("CANNOT_FIND_SERIAL_NUMBER_IN_KEY_DATA");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }
                if(!update.getOldSerialNum().equals(update.getNewSerialNum())) {
                    conditions = new ArrayList<>();
                    conditions.add(new QueryCondition(ConditionType.EQ, "sn", update.getNewSerialNum()));
                    conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", update.getNcsn()));
                    conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
                    if(queryList(NcSerialMaster.class, conditions, session).size() != 0) {
                        response.setMessage("SERIAL_NUMBER_IS_NOT_UNIQUE_IN_KEY_DATA");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                        return response;
                    }
                }
            }

            if(ncsn != -1) {
                conditions = new ArrayList<>();
                conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
                conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
                Nonconform nonconform = querySingle(session, Nonconform.class, conditions);
                nonconform.setWhoModified(loginId);
                nonconform.setDateModified(utilDAO.getCurrentUTCDate());
                nonconform.setRevision(nonconform.getRevision() + 1);
                NonconformHist nonconformHist = new NonconformHist();
                BeanUtils.copyProperties(nonconform, nonconformHist);
                session.save(nonconformHist);
                session.update(nonconform);
            }
            Map<String, RiTransact> riTransactBySn = new HashMap<>();
            List <String> riTransactOldSerials = new ArrayList<>();
            List<RiTransact> riTransactList = new ArrayList<>();

            for(NcKeyDataUpdateDTO update : updates) {
                conditions = new ArrayList<>();
                conditions.add(new QueryCondition(ConditionType.EQ, "sn", update.getOldSerialNum()));
                conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", update.getNcsn()));
                conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
                NcSerialMaster ncSerialMaster = querySingle(session, NcSerialMaster.class, conditions);
                String modLinkFrom = ncSerialMaster.getModLinkFrom();
                ncSerialMaster.setSn(update.getNewSerialNum());
                ncSerialMaster.setDateCode(update.getDateCode());
                ncSerialMaster.setHeatCode(update.getHeatCode());
                ncSerialMaster.setLotCode(update.getLotCode());
                ncSerialMaster.setTraceCode(update.getTraceCode());
                session.update(ncSerialMaster);
                conditions = new ArrayList<>();
                conditions.add(new QueryCondition(ConditionType.EQ, "dispPnSn", update.getOldSerialNum()));
                conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", update.getNcsn()));
                conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
                List<Ncline> nclines = queryList(Ncline.class, conditions, session);
                for(Ncline ncline : nclines) {
                    ncline.setDispPnSn(update.getNewSerialNum());
                    ncline.setRevision(ncline.getRevision() + 1);
                    NclineHist nclineHist = new NclineHist();
                    BeanUtils.copyProperties(ncline, nclineHist);
                    session.update(ncline);
                    session.save(nclineHist);
                }
                conditions = new ArrayList<>();
                conditions.add(new QueryCondition(ConditionType.EQ, "dispPnSn", update.getOldSerialNum()));
                conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", update.getNcsn()));
                conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
                List<NclineD> nclineDs = queryList(NclineD.class, conditions, session);
                for(NclineD nclineD : nclineDs) {
                    nclineD.setDispPnSn(update.getNewSerialNum());
                    nclineD.setRevision(nclineD.getRevision() + 1);
                    NclineDHist nclineDHist = new NclineDHist();
                    BeanUtils.copyProperties(nclineD, nclineDHist);
                    session.update(nclineD);
                    session.save(nclineDHist);
                }
                if("IP".equals(modLinkFrom)) {
                    conditions = new ArrayList<>();
                    conditions.add(new QueryCondition(ConditionType.EQ, "serialNum", update.getOldSerialNum()));
                    conditions.add(new QueryCondition(ConditionType.EQ, "childNcsn", update.getNcsn()));
                    conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
                    IpTransact ipTransact = querySingle(session, IpTransact.class, conditions);
                    if(ipTransact != null) {
                        ipTransact.setSerialNum(update.getNewSerialNum());
                        ipTransact.setDateCode(update.getDateCode());
                        ipTransact.setHeatCode(update.getHeatCode());
                        ipTransact.setLotCode(update.getLotCode());
                        session.update(ipTransact);
                    }
                } else if("RI".equals(modLinkFrom)) {
                    conditions = new ArrayList<>();
                    conditions.add(new QueryCondition(ConditionType.EQ, "beginningSn", update.getOldSerialNum()));
                    conditions.add(new QueryCondition(ConditionType.EQ, "riNcsn", update.getNcsn()));
                    conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
                    RiTransact riTransact = querySingle(session, RiTransact.class, conditions);
                    RiTransact riTransactOfOldSerial = new RiTransact();
                    BeanUtils.copyProperties(riTransact, riTransactOfOldSerial);
                    if(riTransact != null) {
                        riTransact.setBeginningSn(update.getNewSerialNum());
                        riTransact.setEndingSn(update.getNewSerialNum());
                        riTransact.setDateCode(update.getDateCode());
                        riTransact.setHeatCode(update.getHeatCode());
                        riTransact.setLotCode(update.getLotCode());
                        riTransact.setTraceCode(update.getTraceCode());
                        riTransact.setRevision(riTransact.getRevision() + 1);
                        RiTransactHist riTransactHist = new RiTransactHist();
                        BeanUtils.copyProperties(riTransact, riTransactHist);
                        session.save(riTransactHist);
                        session.update(riTransact);
                        if (!StringHelper.isNullorEmpty(update.getOldSerialNum())
                                && !StringHelper.isNullorEmpty(update.getNewSerialNum())
                                && !update.getNewSerialNum().equals(update.getOldSerialNum())) {
                            riTransactList.add(riTransactOfOldSerial);
                            riTransactOldSerials.add(update.getOldSerialNum());
                            riTransactBySn.put(update.getOldSerialNum(), riTransactOfOldSerial);
                        }
                        if (!StringHelper.isNullorEmpty(update.getNewSerialNum())) {
                            createOrUpdateRiSerialFromRiTransact(session, riTransact);
                        }
                    }
                }
                conditions = new ArrayList<>();
                conditions.add(new QueryCondition(ConditionType.EQ, "serialnum", update.getOldSerialNum()));
                conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", update.getNcsn()));
                conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
                SnTransHist snTransHist = querySingle(session, SnTransHist.class, conditions);
                if(snTransHist != null) {
                    snTransHist.setSerialnum(update.getNewSerialNum());
                    snTransHist.setDateCode(update.getDateCode());
                    snTransHist.setHeatCode(update.getHeatCode());
                    snTransHist.setLotCode(update.getLotCode());
                    snTransHist.setTraceCode(update.getTraceCode());
                    snTransHist.setRevision(snTransHist.getRevision() + 1);
                    SnTransHistAudit snTransHistAudit = new SnTransHistAudit();
                    BeanUtils.copyProperties(snTransHist, snTransHistAudit);
                    session.save(snTransHistAudit);
                    session.update(snTransHist);
                }
            }
            for(String oldSerial : riTransactOldSerials) {
                RiTransact riTransact = riTransactBySn.get(oldSerial);
                if (!isNull(riTransact)) {
                    conditions = new ArrayList<>();
                    conditions.add(new QueryCondition(ConditionType.EQ, "beginningSn", oldSerial));
                    conditions.add(new QueryCondition(ConditionType.EQ, "receiverNum", riTransact.getReceiverNum()));
                    conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", riTransact.getPartNumber()));
                    conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
                    conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
                    if (isNull(querySingle(session, RiTransact.class, conditions))) {
                        riSerialsDAO.inactivateRiSerial(session, riTransact.getReceiverNum(), riTransact.getPartNumber(),
                                oldSerial, riTransact.getBusinessUnit());
                    }
                }
            }
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
        return response;
    }

    
    public List<NcProcessReport> getNcProcessReportTypeList(List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<NcProcessReport> result = queryList(NcProcessReport.class, conditions, session);
        return result;
    }

    
    public NcProcessReport getNcProcessReportType(String value, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncRptType", value));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        NcProcessReport result = querySingle(session, NcProcessReport.class, conditions);
        return result;
    }

    public List<NcProcessReport> getNcProcessReportTypeList(String ncRptType, List<String> buList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncRptType", ncRptType));

        return queryList(NcProcessReport.class, conditions);
    }

    public List<NcTypeRptTypeRel> getNcProcessReportTypeRel(String value, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncRptType", value));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<NcTypeRptTypeRel> result = queryList(NcTypeRptTypeRel.class, conditions, session);
        return result;
    }

    public void updateSaveNcProcessReportType(NcProcessReport processRecord, Boolean isNewRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord) {
                session.save(processRecord);
            } else {
                session.update(processRecord);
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

    public void deleteNcProcessReportType(NcProcessReport processRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.remove(processRecord);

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

    
    public List<Nonconform> getOpenNcOverToDate(NCDailyActivityLogRequestDTO request, Date fromDate) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<Nonconform> criteria = builder.createQuery(Nonconform.class);
        Root<Nonconform> root = criteria.from(Nonconform.class);
        final List<Predicate> predicates = new ArrayList<>(11);

        predicates.add(builder.equal(root.get("businessUnit"), request.getBusinessUnit()));
        predicates.add(builder.notEqual(root.get("ncStatus"), "VD"));
        predicates.add(builder.lessThan(root.get("ncDateCreat"), fromDate));
        predicates.add(builder.in(root.get("ncType")).value(request.getSelectedNcType()));

        if (!StringHelper.isNullorEmpty(request.getNcLocation())) {
            if (request.getNcLocation().contains("%") || request.getNcLocation().contains("_")) {
                predicates.add(builder.like(root.get("ncLocation"), request.getNcLocation()));
            } else {
                predicates.add(builder.equal(root.get("ncLocation"),request.getNcLocation()));
            }
        }
        if (!StringHelper.isNullorEmpty(request.getNcPn())) {
            if (request.getNcPn().contains("%") || request.getNcPn().contains("_")) {
                predicates.add(builder.like(root.get("ncPn"), request.getNcPn()));
            } else {
                predicates.add(builder.equal(root.get("ncPn"),request.getNcPn()));
            }
        }
        if (!StringHelper.isNullorEmpty(request.getNcProgramcode())) {
            if (request.getNcProgramcode().contains("%") || request.getNcProgramcode().contains("_")) {
                predicates.add(builder.like(root.get("ncProgramcode"),request.getNcProgramcode()));
            } else {
                predicates.add(builder.equal(root.get("ncProgramcode"),request.getNcProgramcode()));
            }
        }
        if (!StringHelper.isNullorEmpty(request.getNcFactoryCode())) {
            if (request.getNcFactoryCode().contains("%") || request.getNcFactoryCode().contains("_")) {
                predicates.add(builder.like(root.get("ncFactoryCode"),request.getNcFactoryCode()));
            } else {
                predicates.add(builder.equal(root.get("ncFactoryCode"),request.getNcFactoryCode()));
            }
        }
        if (!StringHelper.isNullorEmpty(request.getNcProject())) {
            if (request.getNcProject().contains("%") || request.getNcProject().contains("_")) {
                predicates.add(builder.like(root.get("ncProject"),request.getNcProject()));
            } else {
                predicates.add(builder.equal(root.get("ncProject"),request.getNcProject()));
            }
        }
        if (!StringHelper.isNullorEmpty(request.getNcContract())) {
            if (request.getNcContract().contains("%") || request.getNcContract().contains("_")) {
                predicates.add(builder.like(root.get("ncContract"),request.getNcContract()));
            } else {
                predicates.add(builder.equal(root.get("ncContract"),request.getNcContract()));
            }
        }
        if (!StringHelper.isNullorEmpty(request.getNcWhoResp())) {
            if (request.getNcWhoResp().contains("%") || request.getNcWhoResp().contains("_")) {
                predicates.add(builder.like(root.get("ncWhoResp"),request.getNcWhoResp()));
            } else {
                predicates.add(builder.equal(root.get("ncWhoResp"),request.getNcWhoResp()));
            }
        }

        Predicate supplierRestrictPredicate = utilDAO.getSupplierRestrictPredicates(root, builder,
                request.getSupplierSiteCodeMap(), "ncSupplier", "siteCode");
        if(!isNull(supplierRestrictPredicate)) {
            predicates.add(supplierRestrictPredicate);
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<Nonconform> nonconform = session.createQuery(criteria).getResultList();

        return nonconform;
    }

    
    public List<NcParetoDTO> ncParetoGroupList(NcParetoRequestDTO req, String groupTable, String groupDesc, String joinNc, String joinGroup, List<String> businessUnitList, boolean activeBySiteCode){
        List<NcParetoDTO> response = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 2048 );
        
        sb.append(" SELECT DISTINCT " + getJoinNcWithCase(joinNc) + " as groupRow, COUNT( DISTINCT nc.NCSN ) as groupCount, de." + groupDesc + " as description \n"
                + " FROM NONCONFORM nc" + getNolockString()
                + " LEFT JOIN NCLINE_D lnd" + getNolockString() + " ON nc.BUSINESS_UNIT = lnd.BUSINESS_UNIT and nc.NCSN = lnd.NCSN \n"
                + " LEFT JOIN NCLINE ln" + getNolockString() + " ON nc.BUSINESS_UNIT = ln.BUSINESS_UNIT and nc.NCSN = ln.NCSN \n"
                + " LEFT JOIN " + groupTable + " de" + getNolockString() + " ON nc.BUSINESS_UNIT = de.BUSINESS_UNIT and " + joinNc + " = de." + joinGroup + " \n"
                + " WHERE nc.BUSINESS_UNIT in :businessUnitList \n" 
                + " and nc.NC_TYPE in :ncType \n"
                + " and nc.NC_STATUS in :ncStatus \n");
        
        //allow blank groups 
        if(req.isShowBlank()== false){
            sb.append("and (" + joinNc + " IS NOT NULL AND " + joinNc + " <> '') \n");
        }
 
        //add in query fields for nonconform table
        sb.append(ncParetoNonconformSelectSql(req));
        
        //add in query fields for line items  
        sb.append(ncParetoNclineSelectSql(req));
        
        //add in query fields for lineD items
        sb.append(ncParetoNclineDSelectSql(req));

        sb.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "nc", "NC_SUPPLIER", "SITE_CODE", activeBySiteCode));

        
        sb.append(" GROUP BY " + getJoinNcWithCase(joinNc) + ", de." + groupDesc + " \n"
                + " HAVING COUNT( * ) > :minPareto \n" 
                + " ORDER BY groupCount DESC \n" );

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameterList("ncStatus", req.getNcStatus());
        query.setParameterList("ncType", req.getNcType());
        query.setParameter("minPareto", req.getMinPareto());
        if(req.getDateCreatedTo() != null){
            Date dateTo = dateUtils.addDay(req.getDateCreatedTo(),1);
            query.setParameter("dateTo", dateTo);
        }
        if(req.getDateCreatedFrom() != null){
            query.setParameter("dateFrom", req.getDateCreatedFrom());
        }
        List<Object[]> qlist = query.list();
        
        for ( Object item[] : qlist ) {
            NcParetoDTO dto = new NcParetoDTO();
            dto.setHeaderValue2((String) item[0]);
            dto.setHeaderValue1(((Number) item[1]).longValue());
            dto.setHeaderValue3((String) item[2]);
            response.add( dto );
        }
        
        return response;
    }
    
    private String getJoinNcWithCase(String joinNc) {
        return    " CASE \n"
                + "     WHEN " + joinNc + " IS NULL OR " + joinNc + " = '' THEN '' \n"
                + "     ELSE " + joinNc + " \n"
                + " END \n";
    }

    public List<NcParetoListDTO> ncParetoNonconformList(NcParetoRequestDTO req, String group, String groupTable, String groupDesc, String joinNc, String joinGroup, List<String> businessUnitList, boolean activeBySiteCode){
        List<NcParetoListDTO> response = new ArrayList<>();
        String buTimeZoneId = businessUnitDAO.getBuTimeZone(businessUnitList.get(0));
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 2048 );

        sb.append(" SELECT DISTINCT nc.NCNUMBER, nc.NC_STATUS, nc.NC_DATE_CREAT, nc.NC_SUMMARY, nc.NCSN \n"
                + " FROM NONCONFORM nc" + getNolockString()
                + " LEFT JOIN NCLINE_D lnd" + getNolockString() + " ON nc.BUSINESS_UNIT = lnd.BUSINESS_UNIT and nc.NCSN = lnd.NCSN \n"
                + " LEFT JOIN NCLINE ln" + getNolockString() + " ON nc.BUSINESS_UNIT = ln.BUSINESS_UNIT and nc.NCSN = ln.NCSN \n"
                + " LEFT JOIN " + groupTable + " de" + getNolockString() + " ON nc.BUSINESS_UNIT = de.BUSINESS_UNIT and " + joinNc + " = de." + joinGroup + " \n"
                + " WHERE nc.BUSINESS_UNIT in :businessUnitList \n" 
                + " and nc.NC_TYPE in :ncType \n"
                + " and nc.NC_STATUS in :ncStatus \n");
        sb.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "nc", "NC_SUPPLIER", "SITE_CODE", activeBySiteCode));
        if(!isNullorEmpty(group)){
           sb.append(" and " + joinNc + " = :group \n" );
        } else {
            sb.append(" and (" + joinNc + " IS NULL OR " + joinNc + " = '') \n");
        }
                
        
        //add in query fields for nonconform table
        sb.append(ncParetoNonconformSelectSql(req));
        
        //add in query fields for line items  
        sb.append(ncParetoNclineSelectSql(req));
        
        //add in query fields for lineD items
        sb.append(ncParetoNclineDSelectSql(req));
                

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameterList("ncStatus", req.getNcStatus());
        query.setParameterList("ncType", req.getNcType());
        if(req.getDateCreatedTo() != null){
            Date dateTo = dateUtils.addDay(req.getDateCreatedTo(),1);
            query.setParameter("dateTo", dateTo);
        }
        if(req.getDateCreatedFrom() != null){
            query.setParameter("dateFrom", req.getDateCreatedFrom());
        }
        if(!isNullorEmpty(group)){
            query.setParameter("group", group);
        }
        List<Object[]> qlist = query.list();
        
        for ( Object item[] : qlist ) {
            NcParetoListDTO dto = new NcParetoListDTO();
            dto.setNcnumber((String) item[0] );
            dto.setNcStatus((String) item[1] );
            dto.setNcDateCreat(dateUtils.convertToBuTimeZone((Date) item[2], buTimeZoneId));
            dto.setNcSummary((String) item[3] );
            dto.setNcsn(((Number) item[4]).longValue());
            response.add( dto );
        }
        
        return response;
    }
    
    
    public List<NclineD> ncParetoLineDList(Long ncsn, List<String> businessUnitList){
        List<NclineD> response = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 2048 );

        sb.append(" SELECT lineD.NC_LETTER, lineD.LINE_NUMBER, lineD.LINE_QTY, lineD.CAUSE_CODE, lineD.DISPOSITION, lineD.LOGINID \n"
                + " FROM NCLINE_D lineD \n"
                + " LEFT JOIN NCLINE line ON line.NCSN = lineD.NCSN and line.NC_LETTER = lineD.NC_LETTER and line.BUSINESS_UNIT = lineD.BUSINESS_UNIT \n" 
                + " WHERE lineD.BUSINESS_UNIT in :businessUnitList \n"
                + " and lineD.NCSN = :ncsn \n" );
                
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("ncsn", ncsn);
        List<Object[]> qlist = query.list();
        
        for ( Object item[] : qlist ) {
            NclineD dto = new NclineD();
            dto.setNcLetter((String) item[0] );
            dto.setLineNumber(((Number) item[1]).longValue());
            dto.setLineQty((BigDecimal) item[2] );
            dto.setCauseCode((String) item[3] );
            dto.setDisposition((String) item[4] );
            dto.setLoginid((String) item[5] );
            response.add( dto );
        }
        
        return response;
    }
    
    public String getNcToChRelationListSql(NCToCHRelationRequestDTO req, boolean activeBySiteCode) {
        StringBuilder sb = new StringBuilder( 2048 );
        
        sb.append(" SELECT NONCONFORM.NCSN, "
                + "NONCONFORM.NCNUMBER, "
                + "NONCONFORM.NC_TYPE, "
                + "CH_IDENTIFICATION.CHNUMBER, "
                + "CH_IDENTIFICATION.CH_STATUS, "
                + "NONCONFORM.BUSINESS_UNIT, "
                + "CH_IDENTIFICATION.CH_WHO_RESP, "
                + "CH_IDENTIFICATION.CH_DATE_CREAT, "
                + "NONCONFORM.NC_QTY_NC, "
                + "CH_EVALUATION.CHSN \n"
                + " FROM NONCONFORM,CH_IDENTIFICATION,CH_EVALUATION \n"
                + " WHERE NONCONFORM.NCSN = CH_EVALUATION.NCSN AND NONCONFORM.BUSINESS_UNIT = CH_EVALUATION.BUSINESS_UNIT AND CH_IDENTIFICATION.CHSN = CH_EVALUATION.CHSN AND CH_IDENTIFICATION.BUSINESS_UNIT = CH_EVALUATION.BUSINESS_UNIT \n");
        
        if(req.getNcNumber() != null && !req.getNcNumber().isEmpty()){           
            sb.append(" AND (NONCONFORM.NCNUMBER = :ncNumber) \n");
        }
        
         sb.append(" AND (NONCONFORM.BUSINESS_UNIT = :businessUnit )\n");
         
        if(req.getNcLocation() != null && !req.getNcLocation().isEmpty()){           
            sb.append(" AND (NONCONFORM.NC_LOCATION = :ncLocation) \n");
        }
        
        sb.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "NONCONFORM", "NC_SUPPLIER", "SITE_CODE", activeBySiteCode));
        
        sb.append(" ORDER BY NONCONFORM.NCSN ASC \n");
        
        return sb.toString();
    }
    
    public List<NcToChRelationDTO> ncToChRelationList(NCToCHRelationRequestDTO req, boolean activeBySiteCode){
        String buTimeZoneId = businessUnitDAO.getBuTimeZone(req.getBusinessUnit());
        List<NcToChRelationDTO> response = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        
        String sql = getNcToChRelationListSql(req, activeBySiteCode);
        
        NativeQuery query = session.createNativeQuery( sql );
        query.setParameter("businessUnit", req.getBusinessUnit());
        
        if(req.getNcNumber() != null && !req.getNcNumber().isEmpty()){           
            query.setParameter("ncNumber", req.getNcNumber());
        }
        
        if(req.getNcLocation() != null && !req.getNcLocation().isEmpty()){           
            query.setParameter("ncLocation", req.getNcLocation());
        }
        
        List<Object[]> queryData = query.list();
        
        for ( Object item[] : queryData ) {
            NcToChRelationDTO dto = new NcToChRelationDTO();
            dto.setNcsn(((Number) item[0]).longValue());
            dto.setNcnumber((String) item[1]);
            dto.setNcType((String) item[2]);
            dto.setChnumber((String) item[3]);
            dto.setChStatus((String) item[4]);
            dto.setBusinessUnit((String) item[5]);
            dto.setChWhoResp((String) item[6]);
            dto.setChDateCreat(dateUtils.convertToBuTimeZone((Date) item[7], buTimeZoneId));
            dto.setNcQtyNc((BigDecimal) item[8]);
            dto.setChsn(((Number) item[9]).longValue());
            response.add(dto);
        }
        return response;
    }
    
    public String getWorkOrderSpecificRouterListSql(WorkOrderSpecificRouterRequestDTO req) {
        StringBuilder sb = new StringBuilder( 2048 );
        
        sb.append("   SELECT \n");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sb.append("TOP 1 \n");
        }
        sb.append(" G_WORK_ORDERS.WORK_ORDER, PART_NUMBER, PART_REVISION,\n" +
                  "   STEP_ORDER, STEP_ORDER_DESC, G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE, \n" +
                  "   OPERATION_DESC FROM G_WORK_ORDERS\n" +
                  "   LEFT JOIN G_WORK_ORDER_OPERATION_STEPS\n" +
                  "   ON G_WORK_ORDERS.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER\n" +
                  "   LEFT JOIN G_OPERATION\n" +
                  "   ON G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE = G_OPERATION.OPERATION_CODE\n" +
                  "   WHERE G_WORK_ORDERS.WORK_ORDER = :WORK_ORDER\n" +
                  "   AND (G_WORK_ORDERS.BUSINESS_UNIT=:BUSINESS_UNIT)\n");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sb.append("    AND rownum = 1");
        }
        sb.append("   ORDER BY G_WORK_ORDERS.WORK_ORDER, G_WORK_ORDERS.PART_NUMBER, G_WORK_ORDERS.PART_REVISION ");
        return sb.toString();
    }
    
    public List<WorkOrderSpecificRouterDTO> workOrderSpecificRouterList(WorkOrderSpecificRouterRequestDTO req){
        List<WorkOrderSpecificRouterDTO> response = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        
        String sql = getWorkOrderSpecificRouterListSql(req);
        
        NativeQuery query = session.createNativeQuery( sql );
        query.setParameter("BUSINESS_UNIT", req.getBusinessUnit());
        
        if(req.getWorkOrder() != null && !req.getWorkOrder().isEmpty()){           
            query.setParameter("WORK_ORDER", req.getWorkOrder());
        }
        
        List<Object[]> queryData = query.list();
        
        for ( Object item[] : queryData ) {
            WorkOrderSpecificRouterDTO dto = new WorkOrderSpecificRouterDTO();
            dto.setWorkOrder((String) item[0]);
            dto.setPartNumber((String) item[1]);
            dto.setPartRevision((String) item[2]);
            dto.setPartNumberAndPartRevision((String)item[1]+(String)item[2]);
            dto.setStepOrder( item[3] == null ? null : item[3].toString());
            dto.setStepOrderDesc((String) item[4]);
            dto.setOperationCode((String) item[5]);
            dto.setOperationDesc((String) item[6]);
            response.add(dto);
        }
        return response;
    }
    
    
    public List<NcParetoDTO> ncParetoCountList(NcParetoRequestDTO req, String groupTable, String groupDesc, String joinNc, String joinGroup, List<String> businessUnitList){
        List<NcParetoDTO> response = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 2048 );
        //Quantity Nonconforming 
        if(req.getParetoOption().equals("Q")){
            if(req.getGroupBy().equals("causeCode") || req.getGroupBy().equals("dispositionCode")){
                sb.append(" SELECT DISTINCT " + joinNc + " as groupRow, sum( lnd.LINE_QTY ) as qtySum, de." + groupDesc + " as description \n"
                    + " FROM NONCONFORM nc \n");
                sb.append(" LEFT JOIN NCLINE_D lnd ON nc.BUSINESS_UNIT = lnd.BUSINESS_UNIT and nc.NCSN = lnd.NCSN \n");
                sb.append(" LEFT JOIN " + groupTable + " de ON nc.BUSINESS_UNIT = de.BUSINESS_UNIT and " + joinNc + " = de." + joinGroup + " \n" 
                    + " WHERE nc.BUSINESS_UNIT in :businessUnitList \n" 
                    + " and nc.NC_TYPE in :ncType \n"
                    + " and nc.NC_STATUS in :ncStatus \n");
                
                //get in query fields for lineD items 
                sb.append(ncParetoNclineDSelectSql(req));
                
                //get in query fields for line items 
                StringBuilder lineString = ncParetoNclineSelectSql(req);
                
                if(!StringHelper.isNullorEmpty(lineString.toString())){

                    //check for avalibale ncsn if line items exist
                    sb.append(" AND  (nc.NCSN IN ( SELECT ln.NCSN  from NCLINE ln where 1=1 \n"
                        + " and ln.BUSINESS_UNIT = :businessUnitList \n");

                    //add in query fields for line items  
                    sb.append(lineString);

                    sb.append(" )) ");
                    
                }
 
            }
            else if(req.getGroupBy().equals("defectCode") || req.getGroupBy().equals("defectLocation") ){   
                sb.append(" SELECT DISTINCT " + joinNc + " as groupRow, sum( ln.LINE_QTY ) as qtySum, de." + groupDesc + " as description \n"
                    + " FROM NONCONFORM nc \n");
                sb.append(" LEFT JOIN NCLINE ln ON nc.BUSINESS_UNIT = ln.BUSINESS_UNIT and nc.NCSN = ln.NCSN \n");
                sb.append(" LEFT JOIN " + groupTable + " de ON nc.BUSINESS_UNIT = de.BUSINESS_UNIT and " + joinNc + " = de." + joinGroup + " \n" 
                    + " WHERE nc.BUSINESS_UNIT in :businessUnitList \n" 
                    + " and nc.NC_TYPE in :ncType \n"
                    + " and nc.NC_STATUS in :ncStatus \n");
                
                //get in query fields for line items 
                sb.append(ncParetoNclineSelectSql(req));
                
                //get in query fields for lineD items 
                StringBuilder lineDString = ncParetoNclineDSelectSql(req);
                
                if(!StringHelper.isNullorEmpty(lineDString.toString())){

                    //check for avalibale ncsn if lineD items exist
                    sb.append(" AND  (nc.NCSN IN ( SELECT lnd.NCSN  from NCLINE_D lnd where 1=1 \n"
                        + " and lnd.BUSINESS_UNIT = :businessUnitList \n");

                    //add in query fields for line items  
                    sb.append(lineDString);

                    sb.append(" )) ");
                    
                }

            }
            else{
                sb.append(" SELECT DISTINCT " + joinNc + " as groupRow, sum( nc.NC_QTY_NC ) as qtySum, de." + groupDesc + " as description \n"
                    + " FROM NONCONFORM nc \n");
                sb.append(" LEFT JOIN " + groupTable + " de ON nc.BUSINESS_UNIT = de.BUSINESS_UNIT and " + joinNc + " = de." + joinGroup + " \n" 
                    + " WHERE nc.BUSINESS_UNIT in :businessUnitList \n" 
                    + " and nc.NC_TYPE in :ncType \n"
                    + " and nc.NC_STATUS in :ncStatus \n");
                
                //get in query fields for line items 
                StringBuilder lineString = ncParetoNclineSelectSql(req);
                
                if(!StringHelper.isNullorEmpty(lineString.toString())){

                    //check for avalibale ncsn if line items exist
                    sb.append(" AND  (nc.NCSN IN ( SELECT ln.NCSN  from NCLINE ln where 1=1 \n"
                        + " and ln.BUSINESS_UNIT = :businessUnitList \n");

                    //add in query fields for line items  
                    sb.append(lineString);

                    sb.append(" )) ");
                    
                }
                
                //get in query fields for lineD items 
                StringBuilder lineDString = ncParetoNclineDSelectSql(req);
                
                if(!StringHelper.isNullorEmpty(lineDString.toString())){

                    //check for avalibale ncsn if lineD items exist
                    sb.append(" AND  (nc.NCSN IN ( SELECT lnd.NCSN  from NCLINE_D lnd where 1=1 \n"
                        + " and lnd.BUSINESS_UNIT = :businessUnitList \n");

                    //add in query fields for line items  
                    sb.append(lineDString);

                    sb.append(" )) ");
                    
                }

            }
        } else if (req.getParetoOption().equals("D")){
            if(req.getGroupBy().equals("causeCode") || req.getGroupBy().equals("dispositionCode")){
                sb.append(" SELECT DISTINCT " + joinNc + " as groupRow, sum( ln.DEFECT_QTY / ln.LINE_QTY * lnd.LINE_QTY ) as qtySum, de." + groupDesc + " as description \n"
                    + " FROM NONCONFORM nc \n");
                sb.append(" LEFT JOIN NCLINE_D lnd ON nc.BUSINESS_UNIT = lnd.BUSINESS_UNIT and nc.NCSN = lnd.NCSN \n");
                sb.append(" LEFT JOIN NCLINE ln ON nc.BUSINESS_UNIT = ln.BUSINESS_UNIT and nc.NCSN = ln.NCSN \n");
                sb.append(" LEFT JOIN " + groupTable + " de ON nc.BUSINESS_UNIT = de.BUSINESS_UNIT and " + joinNc + " = de." + joinGroup + " \n" 
                    + " WHERE nc.BUSINESS_UNIT in :businessUnitList \n" 
                    + " and nc.NC_TYPE in :ncType \n"
                    + " and nc.NC_STATUS in :ncStatus \n"
                    + " and ln.DEFECT_QTY > 0 and ln.LINE_QTY > 0 and lnd.LINE_QTY > 0 \n");
                
                //get in query fields for line items 
                sb.append(ncParetoNclineSelectSql(req));
                
                //get in query fields for lineD items 
                sb.append(ncParetoNclineDSelectSql(req));
                
            }
            else{   
                sb.append(" SELECT DISTINCT " + joinNc + " as groupRow, sum( ln.DEFECT_QTY ) as qtySum, de." + groupDesc + " as description \n"
                    + " FROM NONCONFORM nc \n");
                sb.append(" LEFT JOIN NCLINE ln ON nc.BUSINESS_UNIT = ln.BUSINESS_UNIT and nc.NCSN = ln.NCSN \n");
                sb.append(" LEFT JOIN " + groupTable + " de ON nc.BUSINESS_UNIT = de.BUSINESS_UNIT and " + joinNc + " = de." + joinGroup + " \n" 
                    + " WHERE nc.BUSINESS_UNIT in :businessUnitList \n" 
                    + " and nc.NC_TYPE in :ncType \n"
                    + " and nc.NC_STATUS in :ncStatus \n");
                
                //get in query fields for line items 
                sb.append(ncParetoNclineSelectSql(req));
                
                //get in query fields for lineD items 
                StringBuilder lineDString = ncParetoNclineDSelectSql(req);
                
                if(!StringHelper.isNullorEmpty(lineDString.toString())){

                    //check for avalibale ncsn if lineD items exist
                    sb.append(" AND  (nc.NCSN IN ( SELECT lnd.NCSN  from NCLINE_D lnd where 1=1 \n"
                        + " and lnd.BUSINESS_UNIT = :businessUnitList \n");

                    //add in query fields for line items  
                    sb.append(lineDString);

                    sb.append(" )) ");
                    
                }                
            }
        } else if(req.getParetoOption().equals("C")){
            sb.append(" SELECT DISTINCT " + joinNc + " as groupRow, sum( lnd.COST_OF_QUALITY ) as qtySum, de." + groupDesc + " as description \n"
                + " FROM NONCONFORM nc \n");
            sb.append(" LEFT JOIN NCLINE_D lnd ON nc.BUSINESS_UNIT = lnd.BUSINESS_UNIT and nc.NCSN = lnd.NCSN \n");
            if(req.getGroupBy().equals("defectCode") || req.getGroupBy().equals("defectLocation") ){
                sb.append(" LEFT JOIN NCLINE ln ON nc.BUSINESS_UNIT = ln.BUSINESS_UNIT and nc.NCSN = ln.NCSN \n");
            }
            sb.append(" LEFT JOIN " + groupTable + " de ON nc.BUSINESS_UNIT = de.BUSINESS_UNIT and " + joinNc + " = de." + joinGroup + " \n" 
                + " WHERE nc.BUSINESS_UNIT in :businessUnitList \n" 
                + " and nc.NC_TYPE in :ncType \n"
                + " and nc.NC_STATUS in :ncStatus \n");

            //get in query fields for lineD items 
            sb.append(ncParetoNclineDSelectSql(req));

            //get in query fields for line items 
            StringBuilder lineString = ncParetoNclineSelectSql(req);

            if(!StringHelper.isNullorEmpty(lineString.toString())){

                //check for avalibale ncsn if line items exist
                sb.append(" AND  (nc.NCSN IN ( SELECT ln.NCSN  from NCLINE ln where 1=1 \n"
                    + " and ln.BUSINESS_UNIT = :businessUnitList \n");

                //add in query fields for line items  
                sb.append(lineString);

                sb.append(" )) ");

            }
        }

//        sb.append("and " + joinNc + " != '' \n");
        
        //allow blank groups 
        if(req.isShowBlank()== false){
            sb.append("and " + joinNc + " IS NOT NULL \n");
        }

        //add in query fields for nonconform table
        sb.append(ncParetoNonconformSelectSql(req));

        sb.append(" GROUP BY " + joinNc + ", de." + groupDesc + " \n" 
            + " HAVING sum( " + ncParetoCountColumn(req) + " ) > :minPareto \n" 
            + " ORDER BY qtySum DESC \n" );

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameterList("ncStatus", req.getNcStatus());
        query.setParameterList("ncType", req.getNcType());
        query.setParameter("minPareto", req.getMinPareto());
        if(req.getDateCreatedTo() != null){
            Date dateTo = dateUtils.addDay(req.getDateCreatedTo(),1);
            query.setParameter("dateTo", dateTo);
        }
        if(req.getDateCreatedFrom() != null){
            query.setParameter("dateFrom", req.getDateCreatedFrom());
        }
        List<Object[]> qlist = query.list();
        
        for ( Object item[] : qlist ) {
            NcParetoDTO dto = new NcParetoDTO();
            dto.setHeaderValue2((String) item[0] );
            dto.setHeaderValue1(((Number) item[1]).longValue() );
            dto.setHeaderValue3((String) item[2] );
            response.add(dto);
        }
        
        return response;
    }
    
    public List<NcagingGroupDTO> getNcAging(NcAgingRequestDTO req, List<String> businessUnitList, Map<String, String> groupByMap, boolean activeBySiteCode){
        List<NcagingGroupDTO> response = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        String sb = getNcAgingSql(req, businessUnitList, groupByMap, activeBySiteCode);
        
        NativeQuery query = session.createNativeQuery(sb);
        
        query.setParameter("dateOfActionFrom", req.getDateCreatedFrom());
        query.setParameter("dateOfActionTo", req.getDateCreatedTo());
        query.setParameterList("businessUnits", businessUnitList);
        List<String> ncTypeList = req.getNcType();
        query.setParameterList("ncTypes", ncTypeList);
        query.setParameterList("ncStatuses", req.getNcStatus());
        
        if(!StringHelper.isNullorEmpty(req.getNcNumber())) {
            query.setParameter("ncnumber", req.getNcNumber());
        }
        if(!StringHelper.isNullorEmpty(req.getNcPo())) {
            query.setParameter("ncPo", req.getNcPo());
        }
        if(!isNull(req.getNcLn())) {
            query.setParameter("ncLn", req.getNcLn());
        }
        if(!StringHelper.isNullorEmpty(req.getNcSupplier())) {
            query.setParameter("ncSupplier", req.getNcSupplier());
        }
        if(!StringHelper.isNullorEmpty(req.getNcPn())) {
            query.setParameter("ncPn", req.getNcPn());
        }
        if(!StringHelper.isNullorEmpty(req.getNcCommodity())) {
            query.setParameter("ncCommodity", req.getNcCommodity());
        }
        if(!StringHelper.isNullorEmpty(req.getWhoModified())) {
            query.setParameter("ncWhoResp", req.getWhoModified());
        }
        if(!StringHelper.isNullorEmpty(req.getNcContract())) {
            query.setParameter("ncContract", req.getNcContract());
        }
        if(!StringHelper.isNullorEmpty(req.getNcLocation())) {
            query.setParameter("ncLocation", req.getNcLocation());
        }
        if(!StringHelper.isNullorEmpty(req.getNcFactoryCode())) {
            query.setParameter("ncFactoryCode", req.getNcFactoryCode());
        }
        if(!StringHelper.isNullorEmpty(req.getNcProject())) {
            query.setParameter("ncProject", req.getNcProject());
        }
        if(!StringHelper.isNullorEmpty(req.getNcPriority())) {
            query.setParameter("ncPriority", req.getNcPriority());
        }
        if(!StringHelper.isNullorEmpty(req.getNcProgramcode())) {
            query.setParameter("ncProgramcode", req.getNcProgramcode());
        }
        if(!StringHelper.isNullorEmpty(req.getCustomerNumber())) {
            query.setParameter("customerNumber", req.getCustomerNumber());
        }
        if(!StringHelper.isNullorEmpty(req.getWorkCenter())) {
            query.setParameter("workCenter", req.getWorkCenter());
        }
        if(!StringHelper.isNullorEmpty(req.getNcRecNum())) {
             query.setParameter("ncRecNum", req.getNcRecNum());
        }
        
        boolean showGroupInfo = groupByMap.get("groupTable") != null && groupByMap.get("joinGroup") != null && groupByMap.get("groupDesc") != null;
        
        List<Object[]> results = query.list();
                 
        Map<String, NcagingGroupDTO> ncAgingGroupMap = new HashMap<>();
        if(results != null && !results.isEmpty()) {
            for(Object[] result : results) {
                NcAgingSubGroupDTO subgroupDTO = new NcAgingSubGroupDTO();
                subgroupDTO.setBeforeStatus((String)result[0]);
                subgroupDTO.setAfterStatus((String)result[1]);
                subgroupDTO.setNcQty(Long.parseLong(((Number)result[2]).toString()));
                subgroupDTO.setDelayTime((BigDecimal)result[3]);
                subgroupDTO.setAvgHoursDelay((BigDecimal)result[4]);
                subgroupDTO.setAvgDaysDelay((BigDecimal)result[5]);
                String groupValue = null;
                String groupDesc = null;
                if("aging.BEFORE_STAT".equals(groupByMap.get("joinNc"))) {
                     groupValue = null;
                }else{
                     groupValue = (result[6] != null) ? result[6].toString() : "";
                }
                if(showGroupInfo) {
                   
                    groupDesc = (String)result[7];
                }
                
                NcagingGroupDTO groupDTO = ncAgingGroupMap.get(groupValue);
                if(groupDTO == null) {
                    groupDTO = new NcagingGroupDTO();
                    groupDTO.setGroupHeader(groupByMap.get("groupHeader"));
                    groupDTO.setGroup(groupValue);
                    groupDTO.setGroupDesc(groupDesc);
                    groupDTO.setNcAgingList(new ArrayList<NcAgingSubGroupDTO>());
                    ncAgingGroupMap.put(groupValue, groupDTO);
                }
                groupDTO.getNcAgingList().add(subgroupDTO);
            }
        }
        
        for(Map.Entry<String, NcagingGroupDTO> entry : ncAgingGroupMap.entrySet()) {
            long totalCaQty = 0;
            BigDecimal totalHoursDelay = BigDecimal.ZERO;
            BigDecimal totalDaysDelay = BigDecimal.ZERO;
            NcagingGroupDTO group = entry.getValue();
            for(NcAgingSubGroupDTO subgroup : group.getNcAgingList()) {
                totalCaQty += subgroup.getNcQty();
                BigDecimal weightedAvgHoursDelay =
                        subgroup.getAvgHoursDelay().multiply(BigDecimal.valueOf(subgroup.getNcQty()));
                totalHoursDelay = totalHoursDelay.add(weightedAvgHoursDelay);
                BigDecimal weightedAvgDaysDelay =
                        subgroup.getAvgDaysDelay().multiply(BigDecimal.valueOf(subgroup.getNcQty()));
                totalDaysDelay = totalDaysDelay.add(weightedAvgDaysDelay);
            }
            group.setTotalNcQty(totalCaQty);
            group.setAvgHoursDelay(totalHoursDelay.divide(BigDecimal.valueOf(totalCaQty), 2, RoundingMode.HALF_UP));
            group.setAvgDaysDelay(totalDaysDelay.divide(BigDecimal.valueOf(totalCaQty), 2, RoundingMode.HALF_UP));
            group.setTotalDelayTime(totalHoursDelay);
        }
        
        response = new ArrayList<>(ncAgingGroupMap.values());
        if(response.isEmpty()){
            NcAgingSubGroupDTO subgroupDTO = new NcAgingSubGroupDTO();
            subgroupDTO.setBeforeStatus("");
            subgroupDTO.setAfterStatus("");
            subgroupDTO.setNcQty(0L);
            subgroupDTO.setDelayTime(new BigDecimal("0.00"));
            subgroupDTO.setAvgHoursDelay(new BigDecimal("0.00"));
            subgroupDTO.setAvgDaysDelay(new BigDecimal("0.00"));
            
            NcagingGroupDTO groupDTO = new NcagingGroupDTO();
            List<NcAgingSubGroupDTO> ncAgingList = new ArrayList<>();
            ncAgingList.add(subgroupDTO);
            groupDTO.setNcAgingList(ncAgingList);
            groupDTO.setTotalNcQty(0L);
            groupDTO.setAvgHoursDelay(new BigDecimal("0.00"));
            groupDTO.setAvgDaysDelay(new BigDecimal("0.00"));
            groupDTO.setTotalDelayTime(new BigDecimal("0.00"));
            
            response.add(groupDTO);
        }
        
            
        return response;
    }
    
    public String getNcAgingSql(NcAgingRequestDTO request, List<String> businessUnitList, Map<String, String> groupByMap, boolean activeBySiteCode) {
        StringBuilder sb = new StringBuilder( 2048 );
        boolean showGroupInfo = groupByMap.get("groupTable") != null && groupByMap.get("joinGroup") != null && groupByMap.get("groupDesc") != null;
        String joiNc = (", " + groupByMap.get("joinNc"));
        sb.append("""
                SELECT aging.BEFORE_STAT beforeStatus, aging.AFTER_STAT afterStatus,
                COUNT(*) statusChangeQty, SUM(aging.DELAY_MIN) / 60.0 dailyTimeHours,
                AVG(aging.DELAY_MIN) / 60.0 averageHoursDelay, AVG(aging.DELAY_MIN) / 480.0 averageDaysDelay
                """);
        if("aging.BEFORE_STAT".equals(groupByMap.get("joinNc"))) {
            joiNc = "";
        }
        else if("dateOfAction".equals(request.getGroupBy())) {
            if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                joiNc = ", TO_CHAR(aging.ACTION_DATE, 'yyyy/mm/dd') ";
                sb.append(joiNc + " actionDate \n");
            } else if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                joiNc = ", CONVERT(nvarchar(12), aging.ACTION_DATE, 111) ";
                sb.append(joiNc + " actionDate \n");
            }
        }
        else {
            sb.append(joiNc + " \n");
        }
        
        if(showGroupInfo) {
            sb.append(" , grp." + groupByMap.get("groupDesc") + " \n");
        }
        sb.append("""
                FROM NONCONFORM nc INNER JOIN NC_AGING aging ON nc.ncsn = aging.ncsn AND nc.BUSINESS_UNIT = aging.BUSINESS_UNIT
                INNER JOIN NC_TYPE ncType ON nc.NC_TYPE = ncType.TYPE_CODE AND ncType.BUSINESS_UNIT IN (:businessUnits)
                """);
        
        if(showGroupInfo) {
            sb.append(" LEFT JOIN " + groupByMap.get("groupTable") + " grp ON " + groupByMap.get("joinNc") + " = grp." + groupByMap.get("joinGroup")
            +" AND nc.BUSINESS_UNIT = grp.BUSINESS_UNIT \n");
        }
        sb.append(" WHERE aging.ACTION_DATE >= :dateOfActionFrom AND aging.ACTION_DATE <= :dateOfActionTo \n");
        sb.append(" AND aging.BEFORE_STAT <> '-'");
        sb.append(" AND nc.NC_TYPE in (:ncTypes) \n");
        sb.append(" AND nc.NC_STATUS in (:ncStatuses) ");
        sb.append(" AND nc.BUSINESS_UNIT IN (:businessUnits) \n");
        
        if(!StringHelper.isNullorEmpty(request.getNcNumber())) {
            if(request.getNcNumber().contains("%") || request.getNcNumber().contains("_")) {
               sb.append(" AND nc.NCNUMBER LIKE (:ncnumber) \n"); 
            } else {
               sb.append(" AND nc.NCNUMBER = (:ncnumber) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getNcPo())) {
            if(request.getNcPo().contains("%") || request.getNcPo().contains("_")) {
               sb.append(" AND nc.NC_PO LIKE (:ncPo) \n"); 
            } else {
               sb.append(" AND nc.NC_PO = (:ncPo) \n");
            }
        }
        if(!isNull(request.getNcLn())) {
            sb.append(" AND nc.NC_LN = (:ncLn) \n");
        }
        if(!StringHelper.isNullorEmpty(request.getNcSupplier())) {
            if(request.getNcSupplier().contains("%") || request.getNcSupplier().contains("_")) {
               sb.append(" AND nc.NC_SUPPLIER LIKE (:ncSupplier) \n"); 
            } else {
               sb.append(" AND nc.NC_SUPPLIER = (:ncSupplier) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getNcPn())) {
            if(request.getNcPn().contains("%") || request.getNcPn().contains("_")) {
               sb.append(" AND nc.NC_PN LIKE (:ncPn) \n"); 
            } else {
               sb.append(" AND nc.NC_PN = (:ncPn) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getNcCommodity())) {
            if(request.getNcCommodity().contains("%") || request.getNcCommodity().contains("_")) {
               sb.append(" AND nc.NC_COMMODITY LIKE (:ncCommodity) \n"); 
            } else {
               sb.append(" AND nc.NC_COMMODITY = (:ncCommodity) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getNcRecNum())) {
            if(request.getNcRecNum().contains("%") || request.getNcRecNum().contains("_")) {
               sb.append(" AND nc.NC_REC_NUM LIKE (:ncRecNum) \n"); 
            } else {
               sb.append(" AND nc.NC_REC_NUM = (:ncRecNum) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getWhoModified())) {
            if(request.getWhoModified().contains("%") || request.getWhoModified().contains("_")) {
               sb.append(" AND nc.NC_WHO_RESP LIKE (:ncWhoResp) \n"); 
            } else {
               sb.append(" AND nc.NC_WHO_RESP = (:ncWhoResp) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getNcContract())) {
            if(request.getNcContract().contains("%") || request.getNcContract().contains("_")) {
               sb.append(" AND nc.NC_CONTRACT LIKE (:ncContract) \n"); 
            } else {
               sb.append(" AND nc.NC_CONTRACT = (:ncContract) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getNcLocation())) {
            if(request.getNcLocation().contains("%") || request.getNcLocation().contains("_")) {
               sb.append(" AND nc.NC_LOCATION LIKE (:ncLocation) \n"); 
            } else {
               sb.append(" AND nc.NC_LOCATION = (:ncLocation) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getNcFactoryCode())) {
            if(request.getNcFactoryCode().contains("%") || request.getNcFactoryCode().contains("_")) {
               sb.append(" AND nc.NC_FACTORY_CODE LIKE (:ncFactoryCode) \n"); 
            } else {
               sb.append(" AND nc.NC_FACTORY_CODE = (:ncFactoryCode) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getNcProject())) {
            if(request.getNcProject().contains("%") || request.getNcProject().contains("_")) {
               sb.append(" AND nc.NC_PROJECT LIKE (:ncProject) \n"); 
            } else {
               sb.append(" AND nc.NC_PROJECT = (:ncProject) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getNcPriority())) {
            if(request.getNcPriority().contains("%") || request.getNcPriority().contains("_")) {
               sb.append(" AND nc.NC_PRIORITY LIKE (:ncPriority) \n"); 
            } else {
               sb.append(" AND nc.NC_PRIORITY = (:ncPriority) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getNcProgramcode())) {
            if(request.getNcProgramcode().contains("%") || request.getNcProgramcode().contains("_")) {
               sb.append(" AND nc.NC_PROGRAMCODE LIKE (:ncProgramcode) \n"); 
            } else {
               sb.append(" AND nc.NC_PROGRAMCODE = (:ncProgramcode) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getCustomerNumber())) {
            if(request.getCustomerNumber().contains("%") || request.getCustomerNumber().contains("_")) {
               sb.append(" AND nc.CUSTOMER_NUMBER LIKE (:customerNumber) \n"); 
            } else {
               sb.append(" AND nc.CUSTOMER_NUMBER = (:customerNumber) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getWorkCenter())) {
            if(request.getWorkCenter().contains("%") || request.getWorkCenter().contains("_")) {
               sb.append(" AND nc.WORK_CENTER LIKE (:workCenter) \n"); 
            } else {
               sb.append(" AND nc.WORK_CENTER = (:workCenter) \n");
            }
        }
        sb.append(utilDAO.getSupplierRestrictSQL(request.getSupplierSiteCodeMap(), "nc", "NC_SUPPLIER", "SITE_CODE", activeBySiteCode ));
        
        sb.append(" GROUP BY aging.BEFORE_STAT, aging.AFTER_STAT "+ joiNc);
        if(showGroupInfo) {
            sb.append(" , grp." + groupByMap.get("groupDesc") + " \n");
        }
        return sb.toString();
    }
    
    private String ncParetoCountColumn(NcParetoRequestDTO req){
        String column = new String();
        if(req.getParetoOption().equals("Q")){
            if(req.getGroupBy().equals("causeCode") || req.getGroupBy().equals("dispositionCode") ){
                column = "lnd.LINE_QTY";
            } else if(req.getGroupBy().equals("defectCode") || req.getGroupBy().equals("defectLocation") ){
                column = "ln.LINE_QTY";
            } else{
                column = "nc.NC_QTY_NC";
            }
        }
        if(req.getParetoOption().equals("D")){
            if(req.getGroupBy().equals("causeCode") || req.getGroupBy().equals("dispositionCode") ){
                column = "ln.DEFECT_QTY / ln.LINE_QTY * lnd.LINE_QTY";
            } else{
                column = "ln.DEFECT_QTY";
            }
        }
        if(req.getParetoOption().equals("C")){
            column = "lnd.COST_OF_QUALITY"; 
        }
        return column;
    }
    
    private StringBuilder ncParetoNonconformSelectSql(NcParetoRequestDTO req){
        StringBuilder sb = new StringBuilder( 2048 );
        if(req.getDateCreatedTo() != null){
            sb.append(" and nc.NC_DATE_CREAT < :dateTo \n");
        }
        if(req.getDateCreatedFrom() != null){
            sb.append(" and nc.NC_DATE_CREAT >= :dateFrom \n");
        }
        
        if(!StringHelper.isNullorEmpty(req.getNcPn())) {
            if(req.getNcPn().contains("%") || req.getNcPn().contains("_")) {
                sb.append(" and nc.NC_PN Like '" + req.getNcPn() + "' \n");
            } else {
               sb.append(" and nc.NC_PN = '" + req.getNcPn() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getNcNumber())) {
            if(req.getNcNumber().contains("%") || req.getNcNumber().contains("_")) {
                sb.append(" and nc.NCNUMBER Like '" + req.getNcNumber() + "' \n");
            } else {
               sb.append(" and nc.NCNUMBER = '" + req.getNcNumber() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getNcCommodity())) {
            if(req.getNcCommodity().contains("%") || req.getNcCommodity().contains("_")) {
                sb.append(" and nc.NC_COMMODITY Like '" + req.getNcCommodity() + "' \n");
            } else {
               sb.append(" and nc.NC_COMMODITY = '" + req.getNcCommodity() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getNcLocation())) {
            if(req.getNcLocation().contains("%") || req.getNcLocation().contains("_")) {
                sb.append(" and nc.NC_LOCATION Like '" + req.getNcLocation() + "' \n");
            } else {
               sb.append(" and nc.NC_LOCATION = '" + req.getNcLocation() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getWhoModified())) {
            if(req.getWhoModified().contains("%") || req.getWhoModified().contains("_")) {
                sb.append(" and nc.WHO_MODIFIED Like '" + req.getWhoModified() + "' \n");
            } else {
               sb.append(" and nc.WHO_MODIFIED = '" + req.getWhoModified() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getNcDeptResp())) {
            if(req.getNcDeptResp().contains("%") || req.getNcDeptResp().contains("_")) {
                sb.append(" and nc.NC_DEPT_RESP Like '" + req.getNcDeptResp() + "' \n");
            } else {
               sb.append(" and nc.NC_DEPT_RESP = '" + req.getNcDeptResp() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getNcPo())) {
            if(req.getNcPo().contains("%") || req.getNcPo().contains("_")) {
                sb.append(" and nc.NC_PO Like '" + req.getNcPo() + "' \n");
            } else {
               sb.append(" and nc.NC_PO = '" + req.getNcPo() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getNcSupplier())) {
            if(req.getNcSupplier().contains("%") || req.getNcSupplier().contains("_")) {
                sb.append(" and nc.NC_SUPPLIER Like '" + req.getNcSupplier() + "' \n");
            } else {
               sb.append(" and nc.NC_SUPPLIER = '" + req.getNcSupplier() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getNcFactoryCode())) {
            if(req.getNcFactoryCode().contains("%") || req.getNcFactoryCode().contains("_")) {
                sb.append(" and nc.NC_FACTORY_CODE Like '" + req.getNcFactoryCode() + "' \n");
            } else {
               sb.append(" and nc.NC_FACTORY_CODE = '" + req.getNcFactoryCode() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getCustomerNumber())) {
            if(req.getCustomerNumber().contains("%") || req.getCustomerNumber().contains("_")) {
                sb.append(" and nc.CUSTOMER_NUMBER Like '" + req.getCustomerNumber() + "' \n");
            } else {
               sb.append(" and nc.CUSTOMER_NUMBER = '" + req.getCustomerNumber() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getOperationCode())) {
            if(req.getOperationCode().contains("%") || req.getOperationCode().contains("_")) {
                sb.append(" and nc.OPERATION_CODE Like '" + req.getOperationCode() + "' \n");
            } else {
               sb.append(" and nc.OPERATION_CODE = '" + req.getOperationCode() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getNcContract())) {
            if(req.getNcContract().contains("%") || req.getNcContract().contains("_")) {
                sb.append(" and nc.NC_CONTRACT Like '" + req.getNcContract() + "' \n");
            } else {
               sb.append(" and nc.NC_CONTRACT = '" + req.getNcContract() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getNcProject())) {
            if(req.getNcProject().contains("%") || req.getNcProject().contains("_")) {
                sb.append(" and nc.NC_PROJECT Like '" + req.getNcProject() + "' \n");
            } else {
               sb.append(" and nc.NC_PROJECT = '" + req.getNcProject() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getNcPriority())) {
            if(req.getNcPriority().contains("%") || req.getNcPriority().contains("_")) {
                sb.append(" and nc.NC_PRIORITY Like '" + req.getNcPriority() + "' \n");
            } else {
               sb.append(" and nc.NC_PRIORITY = '" + req.getNcPriority() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getNcProgramcode())) {
            if(req.getNcProgramcode().contains("%") || req.getNcProgramcode().contains("_")) {
                sb.append(" and nc.NC_PROGRAMCODE Like '" + req.getNcProgramcode() + "' \n");
            } else {
               sb.append(" and nc.NC_PROGRAMCODE = '" + req.getNcProgramcode() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getWorkOrder())) {
            if(req.getWorkOrder().contains("%") || req.getWorkOrder().contains("_")) {
                sb.append(" and nc.WORK_ORDER Like '" + req.getWorkOrder() + "' \n");
            } else {
               sb.append(" and nc.WORK_ORDER = '" + req.getWorkOrder() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getProcessCode())) {
            if(req.getProcessCode().contains("%") || req.getProcessCode().contains("_")) {
                sb.append(" and nc.PROCESS_CODE Like '" + req.getProcessCode() + "' \n");
            } else {
               sb.append(" and nc.PROCESS_CODE = '" + req.getProcessCode() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getWorkCenter())) {
            if(req.getWorkCenter().contains("%") || req.getWorkCenter().contains("_")) {
                sb.append(" and nc.WORK_CENTER Like '" + req.getWorkCenter() + "' \n");
            } else {
                sb.append(" and nc.WORK_CENTER = '" + req.getWorkCenter() + "' \n");
            }
        }
        if(!isNull(req.getNcLn())) {
            sb.append(" and nc.NC_LN = " + req.getNcLn() + " \n");
        }
        if(!StringHelper.isNullorEmpty(req.getNcRecNum())) {
            if(req.getNcRecNum().contains("%") || req.getNcRecNum().contains("_")) {
                sb.append(" and nc.NC_REC_NUM Like '" + req.getNcRecNum() + "' \n");
            } else {
                sb.append(" and nc.NC_REC_NUM = '" + req.getNcRecNum() + "' \n");
            }
        }
        return sb;
    }
    
    private StringBuilder ncParetoNclineSelectSql(NcParetoRequestDTO req){
        StringBuilder sb = new StringBuilder( 2048 );
        if(!StringHelper.isNullorEmpty(req.getLineDefectCode())) {
            if(req.getLineDefectCode().contains("%") || req.getLineDefectCode().contains("_")) {
                sb.append(" and ln.DEFECT_CODE Like '" + req.getLineDefectCode() + "' \n");
            } else {
               sb.append(" and ln.DEFECT_CODE = '" + req.getLineDefectCode() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getLineDefectLocation())) {
            if(req.getLineDefectLocation().contains("%") || req.getLineDefectLocation().contains("_")) {
                sb.append(" and ln.DEFECT_LOCATION Like '" + req.getLineDefectLocation() + "' \n");
            } else {
               sb.append(" and ln.DEFECT_LOCATION = '" + req.getLineDefectLocation() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getLineDispositionCode())) {
            if(req.getLineDispositionCode().contains("%") || req.getLineDispositionCode().contains("_")) {
                sb.append(" and ln.DISPOSITION Like '" + req.getLineDispositionCode() + "' \n");
            } else {
               sb.append(" and ln.DISPOSITION = '" + req.getLineDispositionCode() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getLineCauseCode())) {
            if(req.getLineCauseCode().contains("%") || req.getLineCauseCode().contains("_")) {
                sb.append(" and ln.CAUSE_CODE Like '" + req.getLineCauseCode() + "' \n");
            } else {
               sb.append(" and ln.CAUSE_CODE = '" + req.getLineCauseCode() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getLineComplaintCode())) {
            if(req.getLineComplaintCode().contains("%") || req.getLineComplaintCode().contains("_")) {
                sb.append(" and ln.COMPLAINT_CODE Like '" + req.getLineComplaintCode() + "' \n");
            } else {
               sb.append(" and ln.COMPLAINT_CODE = '" + req.getLineComplaintCode() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getLineProcessCode())) {
            if(req.getLineProcessCode().contains("%") || req.getLineProcessCode().contains("_")) {
                sb.append(" and ln.PROCESS_CODE Like '" + req.getLineProcessCode() + "' \n");
            } else {
               sb.append(" and ln.PROCESS_CODE = '" + req.getLineProcessCode() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getLineSubassy())) {
            if(req.getLineSubassy().contains("%") || req.getLineSubassy().contains("_")) {
                sb.append(" and ln.DISP_PN Like '" + req.getLineSubassy() + "' \n");
            } else {
               sb.append(" and ln.DISP_PN = '" + req.getLineSubassy() + "' \n");
            }
        }
        return sb;
    }
    
        
    private StringBuilder ncParetoNclineDSelectSql(NcParetoRequestDTO req){
        StringBuilder sb = new StringBuilder( 2048 );
        if(!StringHelper.isNullorEmpty(req.getLineDispositionCode())) {
            if(req.getLineDispositionCode().contains("%") || req.getLineDispositionCode().contains("_")) {
                sb.append(" and lnd.DISPOSITION Like '" + req.getLineDispositionCode() + "' \n");
            } else {
               sb.append(" and lnd.DISPOSITION = '" + req.getLineDispositionCode() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getLineCauseCode())) {
            if(req.getLineCauseCode().contains("%") || req.getLineCauseCode().contains("_")) {
                sb.append(" and lnd.CAUSE_CODE Like '" + req.getLineCauseCode() + "' \n");
            } else {
               sb.append(" and lnd.CAUSE_CODE = '" + req.getLineCauseCode() + "' \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getLineSubassy())) {
            if(req.getLineSubassy().contains("%") || req.getLineSubassy().contains("_")) {
                sb.append(" and lnd.DISP_PN Like '" + req.getLineSubassy() + "' \n");
            } else {
               sb.append(" and lnd.DISP_PN = '" + req.getLineSubassy() + "' \n");
            }
        }
        return sb;
    }

    public void saveUpdateNcHoldRel(NcHoldRel ncHoldRel) throws IllegalAccessException, InvocationTargetException {
        
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            NcHoldRelHist ncHoldRelHist = new NcHoldRelHist();
            NcHoldRel maxNcHoldRel= getHoldRelNc(ncHoldRel.getNcsn(), ncHoldRel.getBusinessUnit());
            if(maxNcHoldRel == null){
                ncHoldRel.setRevision(1);
            }else{
                ncHoldRel.setRevision((maxNcHoldRel.getRevision()) + 1);
}
            
            BeanUtils.copyProperties(ncHoldRel, ncHoldRelHist);
            session.saveOrUpdate(ncHoldRel);

            session.save(ncHoldRelHist);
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
    
    
    public NcHoldRel getHoldRelNc(long ncsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcHoldRel> criteria = builder.createQuery(NcHoldRel.class);

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<NcHoldRel> subRoot = subquery.from(NcHoldRel.class);
        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subRoot.get("ncHoldRelId").get("businessUnit"), businessUnit));
        subPredicates.add(builder.equal(subRoot.get("ncHoldRelId").get("ncsn"), ncsn));
        subquery.select(builder.max(subRoot.get("revision"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        Root<NcHoldRel> root = criteria.from(NcHoldRel.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("ncHoldRelId").get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("ncHoldRelId").get("ncsn"), ncsn));
        predicates.add(builder.equal(root.get("revision"), subquery));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        NcHoldRel ncHoldRel = session.createQuery(criteria).uniqueResult();
        return ncHoldRel;
    }

    public List<Nonconform> getNcList(String pn, String sn, String lotCode, String heatCode, String dateCode, String businessUnit) {
        return getNcList(pn, sn, lotCode, heatCode, dateCode, businessUnit, false);
    }
 public List<Nonconform> getNcList(String pn, String sn, String lotCode, String heatCode, String dateCode, String businessUnit, boolean avoidVoidNc){
      List<Nonconform> response = new ArrayList<>();
      
        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT n.*  \n");
        sb.append(" FROM nonconform n, nc_serial_master nsm  \n");
        sb.append(" WHERE n.business_unit = :businessUnit  \n");
        sb.append(" AND n.business_unit = nsm.business_unit  \n");
        sb.append(" AND  n.ncsn = nsm.ncsn  \n");

        if(avoidVoidNc) {
            sb.append(" AND n.NC_STATUS <> 'VD'");
        }
        
        if ( StringUtils.isNotEmpty( pn ) ) {
          sb.append(" AND n.NC_PN = :pn  \n");  
        }
        
        if ( StringUtils.isNotEmpty( sn ) ) {
          sb.append(" AND nsm.sn = :sn  \n");  
        } else {
            if ( StringUtils.isNotEmpty( lotCode ) ) {
                sb.append(" AND nsm.lot_code = :lotCode  \n");
            }
            if ( StringUtils.isNotEmpty( heatCode ) ) {
                sb.append(" AND nsm.heat_code = :heatCode  \n");
            }

            if ( StringUtils.isNotEmpty( dateCode ) ) {
                sb.append(" AND nsm.date_code = :dateCode  \n");
            }
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.addEntity("n", Nonconform.class);
        query.setParameter("businessUnit", businessUnit);

        if (StringUtils.isNotEmpty(pn)) {
         query.setParameter("pn", pn);
        }
         if (StringUtils.isNotEmpty(sn)) {
             query.setParameter("sn", sn);
         } else {
             if (StringUtils.isNotEmpty(lotCode)) {
                 query.setParameter("lotCode", lotCode);
             }
             if (StringUtils.isNotEmpty(heatCode)) {
                 query.setParameter("heatCode", heatCode);
             }
             if (StringUtils.isNotEmpty(dateCode)) {
                 query.setParameter("dateCode", dateCode);
             }
         }



        response = query.list();
        return response;
    }
 
 public List<LinkedNcDTO> getLinkedNcRecords(String businessUnit, String moduleLinkFrom, Long moduleLinkSN) {
        Session session = sessionFactory.getCurrentSession();
        List<LinkedNcDTO> response = new ArrayList<>();
        NativeQuery query = null;
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT \n"
                + " NCSN, NCNUMBER, NC_STATUS, NC_QTY_NC, MOD_LINK_FROM, MOD_LINK_SN \n"
                + " FROM NONCONFORM\n"
                + " WHERE NONCONFORM.BUSINESS_UNIT = :businessUnit \n"
                + " AND NONCONFORM.MOD_LINK_SN = :moduleLinkSN \n"
                + " AND NONCONFORM.MOD_LINK_FROM = :moduleLinkFrom \n"
                + " AND NONCONFORM.NC_STATUS <> 'VD' ");

        query = session.createNativeQuery(sql.toString());
        query.setParameter("moduleLinkSN", moduleLinkSN);
        query.setParameter("moduleLinkFrom", moduleLinkFrom);
        query.setParameter("businessUnit", businessUnit);

        List<Object[]> queryResponse = query.list();
        
        for(Object[] queryObj : queryResponse) {
            LinkedNcDTO record = new LinkedNcDTO();
            record.setNcsn(((Number) queryObj[0]).longValue());
            record.setNcnumber(((String) queryObj[1]));
            record.setNcStatus(((String) queryObj[2]));
            record.setNcQtyNc((queryObj[3] != null)?((BigDecimal)queryObj[3]) : BigDecimal.ZERO);
            record.setModLinkFrom(((String) queryObj[4]));
            record.setModLinkSn((queryObj[5] != null)?((Number)queryObj[5]).longValue() : 0L);
            response.add(record);
        }
        return response;
    }
 
    public List<NcCustomData> getNcCustomData(Session session, long ncsn, String busUnit, String screen, String letter, long lineNum) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcCustomData> criteria = builder.createQuery(NcCustomData.class);
        Root<NcCustomData> root = criteria.from(NcCustomData.class);

        final List<Predicate> predicates = new ArrayList<>(6);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("ncsn"), ncsn));
        predicates.add(builder.equal(root.get("screenName"), screen));
        if (StringUtils.isNotEmpty(letter)) {
            predicates.add(builder.equal(root.get("ncLetter"), letter));
        }
        if (lineNum > 0) {
            predicates.add(builder.equal(root.get("ncLine"), lineNum));
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<NcCustomData> response = session.createQuery(criteria).getResultList();
        
        return response;
    }
    
    public void saveNcCustomData(Session session, NcCustomData cd) {
        session.save(cd);
    }
    
    public void deleteNcline(Session session, Ncline ncl) {
        NclineHist nclineHist = new NclineHist();
        
        BeanUtils.copyProperties(ncl, nclineHist);
        nclineHist.setIsLetterDeleted("T");
        nclineHist.setRevision(ncl.getRevision() + 1);
        session.save(nclineHist);
        
        session.delete(ncl);
    }
    
    public void deleteNclineC(Session session, NclineC ncl) {
        NclineCHist nclineHist = new NclineCHist();
        
        BeanUtils.copyProperties(ncl, nclineHist);
        nclineHist.setIsLetterDeleted("T");
        nclineHist.setRevision(ncl.getRevision() + 1);
        session.save(nclineHist);
        
        session.delete(ncl);
    }
    
    public void deleteNclineD(Session session, NclineD ncl) {
        NclineDHist nclineHist = new NclineDHist();
        
        BeanUtils.copyProperties(ncl, nclineHist);
        nclineHist.setIsLetterDeleted("T");
        nclineHist.setRevision(ncl.getRevision() + 1);
        session.save(nclineHist);
        
        session.delete(ncl);
    }
    
    public void removeSerialItems(Session session, String table, long ncsn, String busUnit, List<Long> transSn) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("DELETE FROM ").append(table).append(" \n");
        sql.append("WHERE NCSN = :ncsn \n");
        sql.append("AND BUSINESS_UNIT = :busUnit \n");
        sql.append("AND NC_TRANSACT_SN IN ( :transList )" );
        
        logger.debug(sql.toString());
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("ncsn", ncsn);
        query.setParameter("busUnit", busUnit);
        query.setParameterList("transList", transSn);
        query.executeUpdate();
    }
    
    public void moveLineDItems(Session session, String table, String busUnit, long oldNcsn, long newNcsn, String oldLetter, String newLetter, long oldLineNum, long newLineNum) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("UPDATE ").append(table).append(" \n");
        sql.append("SET NCSN = :newNcsn, NC_LETTER = :newLetter, LINE_NUMBER = :newLineNum \n");
        sql.append("WHERE NCSN = :oldNcsn AND NC_LETTER = :oldLetter \n");
        sql.append("AND LINE_NUMBER = :oldLineNum AND BUSINESS_UNIT = :busUnit \n");
        
        logger.debug(sql.toString());
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("busUnit", busUnit);
        query.setParameter("oldNcsn", oldNcsn);
        query.setParameter("newNcsn", newNcsn);
        query.setParameter("oldLetter", oldLetter);
        query.setParameter("newLetter", newLetter);
        query.setParameter("oldLineNum", oldLineNum);
        query.setParameter("newLineNum", newLineNum);
        
        query.executeUpdate();
    }
    
    public void moveNclineD(Session session, String busUnit, long oldNcsn, long newNcsn, String oldLetter, String newLetter, long oldLineNum, long newLineNum) {
        moveLineDItems(session, "NCLINE_D", busUnit, oldNcsn, newNcsn, oldLetter, newLetter, oldLineNum, newLineNum);
    }
    
    public void moveNclineDHist(Session session, String busUnit, long oldNcsn, long newNcsn, String oldLetter, String newLetter, long oldLineNum, long newLineNum) {
        moveLineDItems(session, "NCLINE_D_HIST", busUnit, oldNcsn, newNcsn, oldLetter, newLetter, oldLineNum, newLineNum);
    }
    
    public void moveNcDispManager(Session session, String busUnit, long oldNcsn, long newNcsn, String oldLetter, String newLetter, long oldLineNum, long newLineNum) {
        moveLineDItems(session, "NC_DISP_MANAGER", busUnit, oldNcsn, newNcsn, oldLetter, newLetter, oldLineNum, newLineNum);
    }
    
    public void moveNcDispManagerHist(Session session, String busUnit, long oldNcsn, long newNcsn, String oldLetter, String newLetter, long oldLineNum, long newLineNum) {
        moveLineDItems(session, "NC_DISP_MANAGER_HIST", busUnit, oldNcsn, newNcsn, oldLetter, newLetter, oldLineNum, newLineNum);
    }
    
    public void fillNcToCaRelationDataSource(List<NcToCaRelDataSourceDTO> dataSource, NcToCaReportRequestDTO request, boolean activeBySiteCode){
        String buTimeZoneID = businessUnitDAO.getBuTimeZone(request.getBusinessUnit());
        StringBuilder sb = new StringBuilder(1024);
        
        sb.append("Select DISTINCT ncn.NCSN, ncn.NCNUMBER, ncn.NC_TYPE, cor.CANUMBER, cor.CA_STATUS,");
        sb.append("ncn.BUSINESS_UNIT, cor.CA_WHO_RESP, cor.CA_SUMMARY, cor.CA_QTY_NC, ");
        sb.append("cor.CA_DATE_CREAT, ncn.NC_PN,ncn.PROCESS_CODE \n");
        sb.append("FROM NONCONFORM ncn LEFT JOIN NCLINE ncl ON (ncn.NCSN=ncl.NCSN) AND ");
        sb.append("(ncn.BUSINESS_UNIT=ncl.BUSINESS_UNIT)");
        sb.append("LEFT JOIN CORRECT cor on (ncl.CANUMBER=cor.CANUMBER) AND ");
        sb.append("(ncl.BUSINESS_UNIT=cor.BUSINESS_UNIT)");
        sb.append("LEFT JOIN CA_LINKED_DOCUMENTS cald on (cor.CASN=cald.CASN) AND ");
        sb.append("(cor.BUSINESS_UNIT=cald.BUSINESS_UNIT) \n");
        sb.append("WHERE 1=1 AND ((ncn.NCSN=cor.MOD_LINK_SN) or ");
        sb.append("((cor.CASN=cald.CASN) AND (ncn.NCSN=cald.MOD_LINK_SN)))\n");
        sb.append("AND ncn.BUSINESS_UNIT = :businessUnit ");
        if(!StringHelper.isNullorEmpty(request.getNcNumber())) {
            sb.append("AND ncn.NCNUMBER = :ncNumber ");
        }
        if(!StringHelper.isNullorEmpty(request.getNcLocation())) {
            sb.append("AND ncn.NC_LOCATION = :ncLocation ");
        }
        if(!StringHelper.isNullorEmpty(request.getNcPn())) {
            sb.append("AND ncn.NC_PN = :ncPN ");
        }
        if(!StringHelper.isNullorEmpty(request.getProcessCode())) {
            sb.append("AND ncn.PROCESS_CODE = :processCode ");
        }

        sb.append(utilDAO.getSupplierRestrictSQL(request.getSupplierSiteCodeMap(), "ncn", "NC_SUPPLIER", "SITE_CODE", activeBySiteCode ));
        
        StringBuilder relationDataQuery = new StringBuilder(1024);
        relationDataQuery.append(sb);
        relationDataQuery.append("ORDER BY ncn.NCSN ASC");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(relationDataQuery.toString());
        
        query.setParameter("businessUnit", request.getBusinessUnit());
        if(!StringHelper.isNullorEmpty(request.getNcNumber())) {
            query.setParameter("ncNumber", request.getNcNumber());
        }
        if(!StringHelper.isNullorEmpty(request.getNcLocation())) {
            query.setParameter("ncLocation", request.getNcLocation());
        }
        if(!StringHelper.isNullorEmpty(request.getNcPn())) {
            query.setParameter("ncPN", request.getNcPn());
        }
        if(!StringHelper.isNullorEmpty(request.getProcessCode())) {
            query.setParameter("processCode", request.getProcessCode());
        }
        
        List<Object[]> queryResponse = query.list();
        
        StringBuilder queryNcNumber = new StringBuilder(1024);
        queryNcNumber.append("Select Distinct ncn.NCNUMBER ");
        queryNcNumber.append("From ( ");
        queryNcNumber.append(sb);
        queryNcNumber.append(" ) ncn Join NONCONFORM on ncn.NCNUMBER = NONCONFORM.NCNUMBER");
        
        NativeQuery distinctNcNumberquery = session.createNativeQuery(queryNcNumber.toString());
        distinctNcNumberquery.setParameter("businessUnit", request.getBusinessUnit());
        query.setParameter("businessUnit", request.getBusinessUnit());
        if(!StringHelper.isNullorEmpty(request.getNcNumber())) {
            distinctNcNumberquery.setParameter("ncNumber", request.getNcNumber());
        }
        if(!StringHelper.isNullorEmpty(request.getNcLocation())) {
            distinctNcNumberquery.setParameter("ncLocation", request.getNcLocation());
        }
        if(!StringHelper.isNullorEmpty(request.getNcPn())) {
            distinctNcNumberquery.setParameter("ncPN", request.getNcPn());
        }
        if(!StringHelper.isNullorEmpty(request.getProcessCode())) {
            distinctNcNumberquery.setParameter("processCode", request.getProcessCode());
        }
        List<String> distinctNcNumberList = distinctNcNumberquery.list();
        List<CaDataByNcNumber> relationList = new ArrayList<>();
        
        for(String ncNumber : distinctNcNumberList){
            List<CAdataForNcToCaReport> newCaDataListForNc = new ArrayList<>();
            for(Object result[] : queryResponse){
                if(result[1].equals(ncNumber)){
                    CAdataForNcToCaReport newCaDataForNc = new CAdataForNcToCaReport();
                    newCaDataForNc.setCaNumber((String) result[3]);
                    newCaDataForNc.setCaStatus((String) result[4]);
                    newCaDataForNc.setCaAssignedTo((String) result[6]);
                    newCaDataForNc.setCaSummary((String) result[7]);
                    newCaDataForNc.setQualityNC((BigDecimal) result[8]);
                    newCaDataForNc.setCaDateCreate(dateUtils.convertToBuTimeZone((Date) result[9], buTimeZoneID));
                    newCaDataListForNc.add(newCaDataForNc);
                }
            }
            if(newCaDataListForNc.size() <= 0) {
                continue;
            }
            CaDataByNcNumber newRelationForNc = new CaDataByNcNumber();
            newRelationForNc.setNcNumber(ncNumber);
            newRelationForNc.setCaData(newCaDataListForNc);
            relationList.add(newRelationForNc);
        }

        if(relationList.size() <= 0){
            CaDataByNcNumber newEmptyRelationForNc = new CaDataByNcNumber();
            List<CAdataForNcToCaReport> newEmptyCaDataListForNc = new ArrayList<>();
            newEmptyRelationForNc.setNcNumber("");
            newEmptyRelationForNc.setCaData(newEmptyCaDataListForNc);
            relationList.add(newEmptyRelationForNc);
        }

        NcToCaRelDataSourceDTO ncToCaRelationDataCollection = new NcToCaRelDataSourceDTO();
        ncToCaRelationDataCollection.setNcToCaRelationList(relationList);
        ncToCaRelationDataCollection.setQuery(sb.append("ORDER BY ncn.NCSN ASC").toString());
        ncToCaRelationDataCollection.setShowQuery(request.isShowSqlQuery());
        
        dataSource.add(ncToCaRelationDataCollection);
    }
    
    public List<NcListingReportPrintDTO> getNcListingForReport(NcListingReportRequestDTO request, String loginId, String businessUnit, List<String> businessUnits, Map<String,String> groupMap, boolean siteCodeManaged) {
        String ncListingSql = getNcListingReportSql(request, loginId, businessUnit, groupMap, siteCodeManaged);
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery ncListingQuery = session.createNativeQuery(ncListingSql.toString() );
        
        if(request.getDateCreatedFrom() != null){
            Date dateFrom = dateUtils.removeTime(request.getDateCreatedFrom());
            Date dateTo = dateUtils.addDay(request.getDateCreatedTo(),1);
            ncListingQuery.setParameter("creationDateFrom", dateFrom);
            if(request.getDateCreatedTo() != null){
                ncListingQuery.setParameter("creationDateTo", dateTo);
            }
            else{
                ncListingQuery.setParameter("creationDateFrom", dateFrom);
            }
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcNumber())){
            ncListingQuery.setParameter("ncNumber", request.getNcNumber());
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcPn())){
            ncListingQuery.setParameter("ncPn", request.getNcPn());
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcCommodity())){
            ncListingQuery.setParameter("ncCommodity", request.getNcCommodity());
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcLocation())){
            ncListingQuery.setParameter("ncLocation", request.getNcLocation());
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcWhoResp())){
            ncListingQuery.setParameter("ncWhoResp", request.getNcWhoResp());
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcDeptResp())){
            ncListingQuery.setParameter("ncDeptResp", request.getNcDeptResp());
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcPo())){
            ncListingQuery.setParameter("ncPo", request.getNcPo());
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcSupplier())){
            ncListingQuery.setParameter("ncSupplier", request.getNcSupplier());
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcFactoryCode())){
            ncListingQuery.setParameter("ncFactoryCode", request.getNcFactoryCode());
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcContract())){
            ncListingQuery.setParameter("ncContract", request.getNcContract());
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcProject())){
            ncListingQuery.setParameter("ncProject", request.getNcProject());
        }
        
        if(!StringHelper.isNullorEmpty(request.getCustomerNumber())){
            ncListingQuery.setParameter("customerNumber", request.getCustomerNumber());
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcPriority())){
            ncListingQuery.setParameter("ncPriority", request.getNcPriority());
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcProgramcode())){
            ncListingQuery.setParameter("ncProgramCode", request.getNcProgramcode());
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcReceivernumber())){
            ncListingQuery.setParameter("ncReceiverNumber", request.getNcReceivernumber());
        }
        
        if(!StringHelper.isNullorEmpty(request.getWorkOrder())){
            ncListingQuery.setParameter("ncWorkOrder", request.getWorkOrder());
        }
        
        if(!StringHelper.isNullorEmpty(request.getWorkCenter())){
            ncListingQuery.setParameter("ncWorkCenter", request.getWorkCenter());
        }
        
        ncListingQuery.setParameterList("ncTypes", request.getNcTypes());
        ncListingQuery.setParameterList("ncStatuses", request.getNcStatus());
        ncListingQuery.setParameterList("businessUnits", businessUnits);
        
        List<NcListingReportPrintDTO> response = new ArrayList<>();
        List<Object[]> queryResult = ncListingQuery.list();
        String currentGroup = "";
        for(Object[] result : queryResult){
            NcListingReportPrintDTO newEntry = new NcListingReportPrintDTO();
            newEntry.setGrouByField((String) result[0]);
            if(StringHelper.isNullorEmpty(currentGroup)){
                currentGroup = (String) result[0];
                newEntry.setNewGroup(Boolean.TRUE);
            }
            else{
                if(currentGroup.equals((String) result[0])){
                    newEntry.setNewGroup(Boolean.TRUE);
                }
                else{
                    currentGroup = (String) result[0];
                    newEntry.setNewGroup(Boolean.FALSE);
                }
            }
            newEntry.setGroupByDesc((String) result[1]);
            newEntry.setNcPn((String) result[2]);
            newEntry.setNcStatus((String) result[3]);
            newEntry.setNcNumber((String) result[4]);
            newEntry.setBusinessUnit((String) result[5]);
            newEntry.setNcSummary((String) result[6]);
            newEntry.setNcQty((BigDecimal) result[7]);
            newEntry.setNcPo((String) result[8]);
            newEntry.setWorkOrder((String) result[9]);
            newEntry.setNcWhoResp((String) result[10]);
            newEntry.setNcDueDate((Date) result[11]);
            newEntry.setNcNCSN((BigDecimal) result[12]);
            if(request.isWithLineAndDesc()){
                newEntry.setNcLetter((String) result[13]);
                newEntry.setNcDefectQty((BigDecimal) result[14]);
                newEntry.setNcDefectCode((String) result[15]);
            }
            response.add(newEntry);
        }
        
        return response;
    }
    
    public String getNcListingReportSql(NcListingReportRequestDTO request, String loginId, String businessUnit, Map<String,String> groupMap, boolean activeBySiteCode){
        StringBuilder query = new StringBuilder(1024);
        
        query.append("SELECT "+ groupMap.get("joinNc") + " as Group_By_Field," + groupMap.get("groupTable") + "." + groupMap.get("groupDesc") + " as GroupByDesc,\n" +
                    "	NONCONFORM.NC_PN, NONCONFORM.NC_STATUS,\n" +
                    "	NONCONFORM.NCNUMBER, NONCONFORM.BUSINESS_UNIT,\n" +
                    "	NONCONFORM.NC_SUMMARY, NONCONFORM.NC_QTY_NC,\n" +
                    "	NONCONFORM.NC_PO, NONCONFORM.WORK_ORDER,\n" +
                    "	NONCONFORM.NC_WHO_RESP, NONCONFORM.DUE_DATE, NONCONFORM.NCSN\n");
        
        if(request.isWithLineAndDesc()){
            query.append(", NCLINE.NC_LETTER, NCLINE.DEFECT_QTY, NCLINE.DEFECT_CODE \n");
        }
        
        query.append("	FROM \n" +
                    "	 NONCONFORM LEFT JOIN " + groupMap.get("groupTable") + " ON  \n" +
                    "	(" + groupMap.get("joinNc") + "=" + groupMap.get("groupTable") + "." + groupMap.get("joinGroup") + ")\n" +
                    "	 AND (" + groupMap.get("groupTable") + ".BUSINESS_UNIT IN (:businessUnits) ) ");
        
        if(request.isWithLineAndDesc()){
            query.append("LEFT JOIN NCLINE ON (NONCONFORM.NCSN=NCLINE.NCSN)");
        }
        
        query.append("WHERE 1=1 AND ");
        
        if(request.getDateCreatedFrom() != null){
            query.append("((NONCONFORM.NC_DATE_CREAT >= :creationDateFrom) AND ");
            if(request.getDateCreatedTo() != null){
                query.append("(NONCONFORM.NC_DATE_CREAT <= :creationDateTo)) ");
            }
            else{
                query.append("(NONCONFORM.NC_DATE_CREAT <= :creationDateFrom)) ");
            }
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcNumber())){
            query.append("AND NONCONFORM.NCNUMBER = :ncNumber ");
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcPn())){
            query.append("AND NONCONFORM.NC_PN = :ncPn ");
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcCommodity())){
            query.append("AND NONCONFORM.NC_COMMODITY = :ncCommodity ");
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcLocation())){
            query.append("AND NONCONFORM.NC_LOCATION = :ncLocation ");
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcWhoResp())){
            query.append("AND NONCONFORM.NC_WHO_RESP = :ncWhoResp ");
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcDeptResp())){
            query.append("AND NONCONFORM.NC_DEPT_RESP = :ncDeptResp ");
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcPo())){
            query.append("AND NONCONFORM.NC_PO  = :ncPo ");
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcSupplier())){
            query.append("AND NONCONFORM.NC_SUPPLIER = :ncSupplier ");
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcFactoryCode())){
            query.append("AND NONCONFORM.NC_FACTORY_CODE = :ncFactoryCode ");
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcContract())){
            query.append("AND NONCONFORM.NC_CONTRACT = :ncContract ");
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcProject())){
            query.append("AND NONCONFORM.NC_PROJECT = :ncProject ");
        }
        
        String cond = projectAccess.createProjectSQL("NONCONFORM.NC_PROJECT", loginId, businessUnit, true);
        if(!StringHelper.isNullorEmpty(cond)) {
            query.append(cond); 
        }
        
        if(!StringHelper.isNullorEmpty(request.getCustomerNumber())){
            query.append("AND NONCONFORM.CUSTOMER_NUMBER = :customerNumber ");
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcPriority())){
            query.append("AND NONCONFORM.NC_PRIORITY = :ncPriority ");
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcProgramcode())){
            query.append("AND NONCONFORM.NC_PROGRAMCODE = :ncProgramCode ");
        }
        
        if(!StringHelper.isNullorEmpty(request.getNcReceivernumber())){
            query.append("AND ((NONCONFORM.NC_REC_NUM = :ncReceiverNumber) OR ");
            query.append("( :ncReceiverNumber in (Select RECEIVER_NUM from NC_MULTIPLE_RECEIVERS where\n" 
                        +"	NCSN = NONCONFORM.NCSN and BUSINESS_UNIT =\n" 
                        +"	NONCONFORM.BUSINESS_UNIT))) ");
        }
        
        if(!StringHelper.isNullorEmpty(request.getWorkOrder())){
            query.append("AND ((NONCONFORM.WORK_ORDER = :ncWorkOrder) OR ");
            query.append(":ncWorkOrder in (Select WORK_ORDER from NC_MULTIPLE_WORK_ORDERS where\n"
                        +"	NCSN = NONCONFORM.NCSN and BUSINESS_UNIT =\n" 
                        +"	NONCONFORM.BUSINESS_UNIT)) ");
        }
        
        if(!StringHelper.isNullorEmpty(request.getWorkCenter())){
            query.append("AND NONCONFORM.WORK_CENTER = :ncWorkCenter ");
        }
        
        query.append("AND NONCONFORM.NC_TYPE in (:ncTypes) ");
        query.append("AND NONCONFORM.NC_STATUS in (:ncStatuses) ");
        query.append(utilDAO.getSupplierRestrictSQL(request.getSupplierSiteCodeMap(), "NONCONFORM", "NC_SUPPLIER", "SITE_CODE", activeBySiteCode ));

        query.append("ORDER BY " + groupMap.get(("joinNc")));
        if(request.getGroupBy().equals("supplier")){
            query.append(",NONCONFORM.NCNUMBER,NONCONFORM.DUE_DATE \n");
        }
        
        return query.toString();
    }
    
    public String getNcHistoryReportSql(NcHistoryReportRequestDTO req, String loginId, String businessUnit, boolean activeBySiteCode) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT NONCONFORM.NCNUMBER, NONCONFORM.NC_STATUS, \n");
        sql.append("	NONCONFORM.NC_SUMMARY, NONCONFORM.NC_QTY_NC, NONCONFORM.NC_DATE_CREAT,\n");
        sql.append("	NONCONFORM.DUE_DATE, NONCONFORM.NC_PN, NONCONFORM.NC_SUPPLIER, \n");
        if ("partNumber".equals(req.getGroupBy())) {
            sql.append("NONCONFORM.NC_PN PN2, ");
        }          
        else if ("supplier".equals(req.getGroupBy())) {
            sql.append("NONCONFORM.NC_SUPPLIER SUP2, ");
        }       
        else if ("project".equals(req.getGroupBy())) {
            sql.append("NONCONFORM.NC_PROJECT, ");
        } 
        else if ("ncType".equals(req.getGroupBy())) {
            sql.append("NONCONFORM.NC_TYPE, ");
        } 
        else if ("factoryCode".equals(req.getGroupBy())) {
            sql.append("NONCONFORM.NC_FACTORY_CODE, ");
        } 
        sql.append("G_VENDOR.V_NAME \n" +
                    "	FROM \n" +
                    "	 NONCONFORM LEFT JOIN G_VENDOR ON  (NONCONFORM.NC_SUPPLIER=G_VENDOR.V_NUMBER) \n");
        sql.append(" AND (G_VENDOR.BUSINESS_UNIT IN (:businessUnits)) WHERE 1=1");
        
        if(req.getDateCreatedFrom() != null) {
            sql.append(" AND NONCONFORM.NC_DATE_CREAT  >= :dateCreatedFrom \n");
            if(req.getDateCreatedTo() != null){
                sql.append(" AND NONCONFORM.NC_DATE_CREAT  <= :dateCreatedTo \n");
            } else {
                sql.append(" AND NONCONFORM.NC_DATE_CREAT  <= :dateCreatedFrom \n");
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getNcNumber())) {
            sql.append(" AND  (NONCONFORM.NCNUMBER = :ncNumber) ");
        }
        if(!StringHelper.isNullorEmpty(req.getNcPo())) {
            sql.append(" AND  (NONCONFORM.NC_PO = :ncPo) ");
        }
        if(req.getNcLn() != null) {
            sql.append(" AND  (NONCONFORM.NC_LN = :ncLn) ");
        }
        if(!StringHelper.isNullorEmpty(req.getNcSupplier())) {
            sql.append(" AND  (NONCONFORM.NC_SUPPLIER = :ncSupplier) ");
        }
        if(!StringHelper.isNullorEmpty(req.getNcPn())) {
            sql.append(" AND  (NONCONFORM.NC_PN = :ncPn) ");
        }
        if(!StringHelper.isNullorEmpty(req.getNcCommodity())) {
                sql.append(" AND  (NONCONFORM.NC_COMMODITY = :ncCommodity) ");
            }
        if(!StringHelper.isNullorEmpty(req.getNcWhoResp())) {
                sql.append(" AND  (NONCONFORM.NC_WHO_RESP = :ncWhoResp) ");
            }
        if(!StringHelper.isNullorEmpty(req.getNcDeptResp())) {
            sql.append(" AND  (NONCONFORM.NC_DEPT_RESP = :ncDeptResp) ");
        }
        if(!StringHelper.isNullorEmpty(req.getNcContract())) {
            sql.append(" AND  (NONCONFORM.NC_CONTRACT = :ncContract) ");
        }
        if(!StringHelper.isNullorEmpty(req.getNcPriority())) {
            sql.append(" AND  (NONCONFORM.NC_PRIORITY = :ncPriority) "); 
        }
        if(!StringHelper.isNullorEmpty(req.getNcProgramcode())) {
            sql.append(" AND  (NONCONFORM.NC_PROGRAMCODE = :ncProgramCode) ");
        }
        if(!StringHelper.isNullorEmpty(req.getNcLocation())) {
            sql.append(" AND  (NONCONFORM.NC_LOCATION = :ncLocation) ");
        }
        if(!StringHelper.isNullorEmpty(req.getCustomerNumber())) {
            sql.append(" AND  (NONCONFORM.CUSTOMER_NUMBER = :customerNumber) ");
        }
        if(!StringHelper.isNullorEmpty(req.getNcFactoryCode())) {
            sql.append(" AND  (NONCONFORM.NC_FACTORY_CODE = :ncFactoryCode) ");
        }
        if(!StringHelper.isNullorEmpty(req.getWorkCenter())) {
            sql.append(" AND  (NONCONFORM.WORK_CENTER = :workCenter) ");
        }
        if(!StringHelper.isNullorEmpty(req.getNcProject())) {
            sql.append(" AND  (NONCONFORM.NC_PROJECT = :ncProject) ");
        }
        if(!StringHelper.isNullorEmpty(req.getWorkOrder())) {
            sql.append(" AND  (NONCONFORM.WORK_ORDER = :workOrder) ");
        }
        if(!StringHelper.isNullorEmpty(req.getNcRecNum())) {
            sql.append(" AND  (NONCONFORM.NC_REC_NUM = :ncRecNum) ");
        }
        sql.append(" AND  (NONCONFORM.BUSINESS_UNIT = :businessUnit) ");
        sql.append(" AND  (NONCONFORM.NC_TYPE in(:ncTypes)) ");
        sql.append(" AND  (NONCONFORM.NC_STATUS in (:ncStatus)) ");
        String cond = projectAccess.createProjectSQL("NONCONFORM.NC_PROJECT", loginId, businessUnit, true);
        if(!StringHelper.isNullorEmpty(cond)) {
            sql.append(cond); 
        }

        sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "NONCONFORM", "NC_SUPPLIER", "SITE_CODE", activeBySiteCode));
        if ("partNumber".equals(req.getGroupBy())) {
            sql.append(" ORDER BY NONCONFORM.NC_PN ASC, NONCONFORM.NC_STATUS ASC ");
        }          
        else if ("supplier".equals(req.getGroupBy())) {
            sql.append(" ORDER BY NONCONFORM.NC_SUPPLIER ASC, NONCONFORM.NC_STATUS ASC ");
        }       
        else if ("project".equals(req.getGroupBy())) {
            sql.append(" ORDER BY NONCONFORM.NC_PROJECT ASC, NONCONFORM.NC_STATUS ASC ");
        } 
        else if ("ncType".equals(req.getGroupBy())) {
            sql.append(" ORDER BY NONCONFORM.NC_TYPE ASC, NONCONFORM.NC_STATUS ASC ");
        } 
        else if ("factoryCode".equals(req.getGroupBy())) {
            sql.append(" ORDER BY NONCONFORM.NC_FACTORY_CODE ASC, NONCONFORM.NC_STATUS ASC ");
        }

        return sql.toString();
    }
    
    public List<NcHistoryReportPrintDTO> ncHistoryListForReport(NcHistoryReportRequestDTO req, String loginId, String businessUnit, List<String> businessUnits, boolean activeBySiteCode) {
        
        String sql = getNcHistoryReportSql(req, loginId, businessUnit, activeBySiteCode);
        String buTimeZoneId = businessUnitDAO.getBuTimeZone(businessUnit);


        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql );
        
        if(req.getDateCreatedFrom() != null) {
            query.setParameter("dateCreatedFrom", req.getDateCreatedFrom());
        }
        if(req.getDateCreatedTo() != null) {
            query.setParameter("dateCreatedTo", dateUtils.addDay(req.getDateCreatedTo(), 1));
        }

        if(!StringHelper.isNullorEmpty(req.getNcNumber())) {
            query.setParameter("ncNumber", req.getNcNumber());
        }
        if(!StringHelper.isNullorEmpty(req.getNcPo())) {
            query.setParameter("ncPo", req.getNcPo());
        }
        if(req.getNcLn() != null) {
            query.setParameter("ncLn", req.getNcLn());
        }
	if(!StringHelper.isNullorEmpty(req.getNcSupplier())) {
            query.setParameter("ncSupplier", req.getNcSupplier());
        }
	if(!StringHelper.isNullorEmpty(req.getNcPn())) {
            query.setParameter("ncPn", req.getNcPn());
        }
	if(!StringHelper.isNullorEmpty(req.getNcCommodity())) {
            query.setParameter("ncCommodity", req.getNcCommodity());
        }
	if(!StringHelper.isNullorEmpty(req.getNcWhoResp())) {
            query.setParameter("ncWhoResp", req.getNcWhoResp());
        }
	if(!StringHelper.isNullorEmpty(req.getNcContract())) {
            query.setParameter("ncContract", req.getNcContract());
        }
	if(!StringHelper.isNullorEmpty(req.getNcPriority())) {
            query.setParameter("ncPriority", req.getNcPriority());
        }
	if(!StringHelper.isNullorEmpty(req.getNcProgramcode())) {
            query.setParameter("ncProgramCode", req.getNcProgramcode());
        }
	if(!StringHelper.isNullorEmpty(req.getNcLocation())) {
            query.setParameter("ncLocation", req.getNcLocation());
        }
	if(!StringHelper.isNullorEmpty(req.getCustomerNumber())) {
            query.setParameter("customerNumber", req.getCustomerNumber());
        }
	if(!StringHelper.isNullorEmpty(req.getNcFactoryCode())) {
            query.setParameter("ncFactoryCode", req.getNcFactoryCode());
        }
	if(!StringHelper.isNullorEmpty(req.getWorkCenter())) {
            query.setParameter("workCenter", req.getWorkCenter());
        }
	if(!StringHelper.isNullorEmpty(req.getWorkOrder())) {
            query.setParameter("workOrder", req.getWorkOrder());
        }
	if(!StringHelper.isNullorEmpty(req.getNcProject())) {
            query.setParameter("ncProject", req.getNcProject());
        }
	if(!StringHelper.isNullorEmpty(req.getNcDeptResp())) {
            query.setParameter("ncDeptResp", req.getNcDeptResp());
        }
	if(!StringHelper.isNullorEmpty(req.getNcRecNum())) {
            query.setParameter("ncRecNum", req.getNcRecNum());
        }
        query.setParameterList("businessUnits", businessUnits);
        query.setParameter("businessUnit", req.getBusinessUnit());
        query.setParameterList("ncTypes", req.getNcTypes());
        query.setParameterList("ncStatus", req.getNcStatus());
        
        List<NcHistoryReportPrintDTO> response = new ArrayList<>();
        List<Object[]> queryResult =  query.list();
        for(Object[] item : queryResult) {
            NcHistoryReportPrintDTO dto = new NcHistoryReportPrintDTO();
            int index = 0;
            dto.setNcnumber((String)item[index++]);
            dto.setNcStatus((String)item[index++]);
            dto.setNcSummary((String)item[index++]);
            dto.setNcQtyNc((BigDecimal)item[index++]);
            dto.setDateCreated(dateUtils.convertToBuTimeZone((Date)item[index++], buTimeZoneId));
            dto.setDueDate((Date)item[index++]);
            dto.setNcPn((String)item[index++]);
            dto.setNcSupplier((String)item[index++]);
            dto.setGroupByValue((String)item[index++]);
            dto.setSupplierName((String)item[index++]);
            response.add(dto);
        }
        return  response;
    }

    public String getAllNcListQuery() {
        // This is only used for demonstration purposes
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT NONCONFORM.* FROM NONCONFORM ");
        sql.append("WHERE (NONCONFORM.BUSINESS_UNIT = :BU) ");
        sql.append("AND (NONCONFORM.NCSN IN :ncSnList) ");
        sql.append("ORDER BY NONCONFORM.NCSN");
        return sql.toString();
    }

    public List<NcTraceableHistObj> getTraceableHistoryList(String businessUnit, List<String> buList, String partNumber, List<String> sn, List<String> lotCode, List<String> dateCode, List<String> heatCode, List<String> traceCode) {
        Session session = sessionFactory.getCurrentSession();
        List<NcTraceableHistObj> response = new ArrayList<>();
        NativeQuery query = null;
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT NC_SERIAL_MASTER.SN, \n");
        sql.append(" NC_SERIAL_MASTER.LOT_CODE, \n");
        sql.append(" NC_SERIAL_MASTER.DATE_CODE, \n");
        sql.append(" NC_SERIAL_MASTER.HEAT_CODE, \n");
        sql.append(" NONCONFORM.NCSN, \n");
        sql.append(" NONCONFORM.NONCONFORM_PK, \n");
        sql.append(" (SELECT PART_DESC FROM G_ITEM_MASTER WHERE NONCONFORM.NC_PN = G_ITEM_MASTER.PART_NUMBER AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:buList))) AS PART_DESC, \n");
        sql.append(" (SELECT COUNTRY_CODE FROM G_ITEM_MASTER WHERE NONCONFORM.NC_PN = G_ITEM_MASTER.PART_NUMBER AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:buList))) AS COUNTRY_CODE, \n");
        sql.append(" (SELECT PROPRIETARY FROM G_ITEM_MASTER WHERE NONCONFORM.NC_PN = G_ITEM_MASTER.PART_NUMBER AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:buList))) AS PROPRIETARY, \n");
        sql.append(" (SELECT PART_STD_COST FROM G_ITEM_MASTER WHERE NONCONFORM.NC_PN = G_ITEM_MASTER.PART_NUMBER AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:buList))) AS PART_STD_COST, \n");
        sql.append(" (SELECT PURCH_PRICE FROM RI_RECORD WHERE NONCONFORM.NC_REC_NUM = RI_RECORD.RECEIVER_NUM AND (NONCONFORM.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT)) AS PURCH_PRICE, \n");
        sql.append(" (SELECT WDS_PROJECT FROM RI_RECORD WHERE NONCONFORM.NC_REC_NUM = RI_RECORD.RECEIVER_NUM AND (NONCONFORM.BUSINESS_UNIT = RI_RECORD.BUSINESS_UNIT)) AS WDS_PROJECT, \n");
        sql.append(" (SELECT V_NAME FROM G_VENDOR WHERE NONCONFORM.NC_SUPPLIER = G_VENDOR.V_NUMBER AND (G_VENDOR.BUSINESS_UNIT IN (:buList))) AS V_NAME, \n");
        sql.append(" (SELECT CUSTOMER_NAME FROM G_CUSTOMER WHERE     (NONCONFORM.CUSTOMER_NUMBER = G_CUSTOMER.CUSTOMER_NUMBER) AND (G_CUSTOMER.BUSINESS_UNIT IN (:buList))) AS CUSTOMER_NAME, \n");
        sql.append(" (SELECT PART_STD_COST FROM G_WORK_ORDERS WHERE (NONCONFORM.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER) AND (G_WORK_ORDERS.BUSINESS_UNIT IN (:buList))) AS WO_PART_STD_COST, \n");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append(" (SELECT FIRSTNAME || '  ' || LASTNAME \n");
        } else {
            sql.append(" (SELECT FIRSTNAME + '  ' + LASTNAME \n" );
        }
        sql.append( " FROM AC_IDS WHERE (NONCONFORM.NC_WHO_RESP = AC_IDS.LOGINID)) AS ASSIGN_TO_FULLNAME, \n");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append(" (SELECT FIRSTNAME || '  ' || LASTNAME \n");
        } else {
            sql.append(" (SELECT FIRSTNAME + '  ' + LASTNAME \n");
        }
        sql.append(" FROM AC_IDS WHERE (NONCONFORM.NC_INSPECTOR = AC_IDS.LOGINID)) AS AUTHOR_FULLNAME, \n");
        sql.append(" NCLINE.NC_LETTER            AS NEW_NC_LETTER, \n");
        sql.append(" NCLINE.LINE_QTY             AS NEW_LINE_QTY, \n");
        sql.append(" NCLINE.DEFECT_QTY           AS NEW_DEFECT_QTY, \n");
        sql.append(" NCLINE.CAUSE_CODE           AS NEW_CAUSE_CODE, \n");
        sql.append(" NCLINE.DISPOSITION          AS NEW_DISPOSITION, \n");
        sql.append(" NCLINE.DEFECT_CODE          AS NEW_DEFECT_CODE, \n");
        sql.append(" NCLINE.PROCESS_CODE         AS NEW_PROCESS_CODE, \n");
        sql.append(" NCLINE.DISP_PN              AS NEW_DISP_PN, \n");
        sql.append(" NCLINE.DISP_PN_SN           AS NEW_DISP_PN_SN, \n");
        sql.append(" NCLINE.CHILD_DOC_NCSN       AS NEW_CHILD_DOC_NCSN, \n");
        sql.append(" NCLINE.DEFECT_LOCATION      AS NEW_DEFECT_LOCATION, \n");
        sql.append(" NCLINE.COMPLAINT_CODE       AS NEW_COMPLAINT_CODE, \n");
        sql.append(" NCLINE.CANUMBER             AS NEW_CANUMBER, \n");
        sql.append(" (SELECT DEF_LONG_DESC FROM G_DEFECT_CODES WHERE NCLINE.DEFECT_CODE = G_DEFECT_CODES.DEFECT_CODE AND R_STATUS = 'A' AND (G_DEFECT_CODES.BUSINESS_UNIT IN (:buList)))  AS NEW_DEFECT_DESC, \n");
        sql.append(" (SELECT PROCESS_DESC FROM G_PROCESS_CODES WHERE NCLINE.PROCESS_CODE = G_PROCESS_CODES.PROCESS_CODE AND R_STATUS = 'A' AND (G_PROCESS_CODES.BUSINESS_UNIT IN (:buList))) AS NEW_PROCESS_DESC, \n");
        sql.append(" NCLINE_D.NC_LETTER          AS WD_NC_LETTER, \n");
        sql.append(" NCLINE_D.LINE_NUMBER        AS WD_LINE_NUMBER, \n");
        sql.append(" NCLINE_D.LINE_QTY           AS WD_LINE_QTY, \n");
        sql.append(" NCLINE_D.DISPOSITION        AS WD_DISPOSITION, \n");
        sql.append(" NCLINE_D.CAUSE_CODE         AS WD_CAUSE_CODE, \n");
        sql.append(" NCLINE_D.COST_OF_QUALITY    AS WD_COST_OF_QUALITY, \n");
        sql.append(" NCLINE_D.ROUTE_CODE         AS WD_ROUTE_CODE, \n");
        sql.append(" NCLINE_D.DISP_PN            AS WD_DISP_PN, \n");
        sql.append(" NCLINE_D.DISP_PN_SN         AS WD_DISP_PN_SN, \n");
        sql.append(" (SELECT DIS_LONG_DESC FROM G_DISP_CODES WHERE NCLINE_D.DISPOSITION = G_DISP_CODES.DIS_CODE AND R_STATUS = 'A' AND (G_DISP_CODES.BUSINESS_UNIT IN (:buList))) AS WD_DISP_DESC, \n");
        sql.append(" NCLINE_D.REFERENCE_DESIGNATOR AS WD_REFERENCE_DESIGNATOR \n");
        sql.append(" FROM NONCONFORM NONCONFORM \n");
        sql.append(" LEFT JOIN NCLINE NCLINE ON (NONCONFORM.NCSN = NCLINE.NCSN) AND (NONCONFORM.BUSINESS_UNIT = NCLINE.BUSINESS_UNIT) \n");
        sql.append(" LEFT JOIN NCLINE_D NCLINE_D ON (NCLINE.NCSN = NCLINE_D.NCSN) AND (NCLINE.NC_LETTER = NCLINE_D.NC_LETTER) AND (NCLINE.BUSINESS_UNIT = NCLINE_D.BUSINESS_UNIT) \n");
        sql.append(" LEFT JOIN NC_SERIAL_DISP NC_SERIAL_DISP ON (NCLINE_D.NCSN = NC_SERIAL_DISP.NCSN) AND (NCLINE_D.NC_LETTER = NC_SERIAL_DISP.NC_LETTER) AND (NCLINE_D.LINE_NUMBER = NC_SERIAL_DISP.LINE_NUMBER) AND (NCLINE_D.BUSINESS_UNIT = NC_SERIAL_DISP.BUSINESS_UNIT) \n");
        sql.append(" LEFT JOIN NC_SERIAL_MASTER NC_SERIAL_MASTER ON (NC_SERIAL_DISP.NCSN = NC_SERIAL_MASTER.NCSN) AND (NC_SERIAL_DISP.NC_TRANSACT_SN = NC_SERIAL_MASTER.NC_TRANSACT_SN) AND (NC_SERIAL_DISP.BUSINESS_UNIT = NC_SERIAL_MASTER.BUSINESS_UNIT) \n");
        sql.append(" WHERE  (NONCONFORM.BUSINESS_UNIT = :businessUnit) \n");
        if(partNumber != null && !partNumber.isEmpty()){
            sql.append("AND (NONCONFORM.NC_PN = :partNumber) \n");
        }
        //        sql.append(" WHERE     (NONCONFORM.NC_PN = :partNumber) \n");
//        sql.append(" AND (NONCONFORM.BUSINESS_UNIT = :businessUnit) \n");
        if(sn != null && !sn.isEmpty()) {
            sql.append(" AND (NC_SERIAL_MASTER.SN IN (:sn)) \n");
        } else {
            sql.append(" AND (NC_SERIAL_MASTER.SN IS NULL) \n");
        }
//                + " AND (   (NC_SERIAL_MASTER.SN IN (:sn)) \n"
//                + " OR (NC_SERIAL_MASTER.LOT_CODE IN (:lotCode)) \n"
//                + " OR (NC_SERIAL_MASTER.DATE_CODE IN (:dateCode)) \n"
//                + " OR (NC_SERIAL_MASTER.HEAT_CODE IN (:heatCode)) \n"
//                + " OR (NC_SERIAL_MASTER.TRACE_CODE IN (:traceCode))) \n"
        sql.append(" ORDER BY NONCONFORM.NCSN, \n"
            + " NCLINE.NC_LETTER, \n"
            + " NCLINE_D.LINE_NUMBER, \n"
            + " NC_SERIAL_MASTER.SN ");

        query = session.createNativeQuery(sql.toString());
        if(partNumber != null && !partNumber.isEmpty()) {
            query.setParameter("partNumber", partNumber);
        }
        if(sn != null && !sn.isEmpty()) {
            query.setParameterList("sn", sn);
        }
//        query.setParameterList("lotCode", lotCode);
//        query.setParameterList("dateCode", dateCode);
//        query.setParameterList("heatCode", heatCode);
//        query.setParameterList("traceCode", traceCode);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("buList", buList);

        List<Object[]> queryResponse = query.list();

        for(Object[] queryObj : queryResponse) {
            NcTraceableHistObj record = new NcTraceableHistObj();
            record.setSn(((String) queryObj[0]));
            record.setLotCode(((String) queryObj[1]));
            record.setDateCode(((String) queryObj[2]));
            record.setHeatCode(((String) queryObj[3]));
            record.setNcsn(((Number) queryObj[4]).longValue());
            record.setNonconformPk(((Number) queryObj[5]).longValue());
            record.setPartDesc(((String) queryObj[6]));
            record.setCountryCode(((String) queryObj[7]));
            record.setProprietary(((String) queryObj[8]));
            record.setPartStdCost(queryObj[9] != null ? ((Number) queryObj[9]).longValue() : null);
            if (queryObj[10] != null) {
                record.setPurchPrice((queryObj[10]).toString());
            }
            record.setWdsProject(((String) queryObj[11]));
            record.setvName(((String) queryObj[12]));
            record.setCustomerName(((String) queryObj[13]));
            record.setWoPartStdCost(queryObj[14] != null ? ((Number) queryObj[14]).longValue() : null);
            record.setAssignToFullName(((String) queryObj[15]));
            record.setAuthorFullName(((String) queryObj[16]));
            record.setNewNcLetter(((String) queryObj[17]));
            record.setNewLineQty( queryObj[18] != null ?  ((Number) queryObj[18]).longValue() : null);
            record.setNewDefectQty( queryObj[19] != null ? ((Number) queryObj[19]).longValue() : null);
            record.setNewCauseCode(((String) queryObj[20]));
            record.setNewDisposition(((String) queryObj[21]));
            record.setNewDefectCode(((String) queryObj[22]));
            record.setNewProcessCode(((String) queryObj[23]));
            record.setNewDispPn(((String) queryObj[24]));
            record.setNewDispPnSn(((String) queryObj[25]));
            record.setNewChildDocNcsn(queryObj[26] != null ?  ((Number) queryObj[26]).longValue() : null);
            record.setNewDefectLocation(((String) queryObj[27]));
            record.setNewComplaintCode(((String) queryObj[28]));
            record.setNewCaNumber(((String) queryObj[29]));
            record.setNewDefectDesc(((String) queryObj[30]));
            record.setNewProcessDesc(((String) queryObj[31]));
            record.setWdNcLetter(((String) queryObj[32]));
            record.setWdLineNumber(queryObj[33] != null ? ((Number) queryObj[33]).longValue() : null);
            record.setWdLineQty(queryObj[34] != null ? ((Number) queryObj[34]).longValue() : null);
            record.setWdDisposition(((String) queryObj[35]));
            record.setWdCauseCode(((String) queryObj[36]));
            record.setWdCostOfQuality( queryObj[37] != null ? ((Number) queryObj[37]).longValue() : null);
            record.setWdRouteCode(((String) queryObj[38]));
            record.setWdDispPn(((String) queryObj[39]));
            record.setWdDispPnSn(((String) queryObj[40]));
            record.setWdDispDesc(((String) queryObj[41]));
            record.setWdReferenceDesignator(((String) queryObj[42]));
            response.add(record);
        }
        return response;
    }

    public List<NcSerialMaster> getNcSerialMasterFromCls(Long ncsn, String letter, Long line, String aBusinessUnit) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append(" SELECT NCSN, SN, BUSINESS_UNIT, NC_TRANSACT_SN, DATE_CODE, LOT_CODE, HEAT_CODE, TRACE_CODE, QUANTITY,  ");
        sql.append(" MOD_LINK_TRANSACT_SN, MOD_LINK_FROM, STORED_UID, RAW_UID, CONCATENATED_UID, NC_SERIAL_MASTER_PK ");
        sql.append(" FROM NC_SERIAL_MASTER ");
        sql.append(" WHERE BUSINESS_UNIT = :businessUnit ");
        sql.append(" AND NCSN = :ncsn ");
        sql.append(" AND NC_TRANSACT_SN IN (SELECT NC_TRANSACT_SN FROM NC_SERIAL_CLS WHERE LINE_NUMBER = :line AND NC_LETTER = :letter AND NCSN = :ncsn AND BUSINESS_UNIT = :businessUnit) ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(NcSerialMaster.class);

        query.setParameter("ncsn", ncsn);
        query.setParameter("businessUnit", aBusinessUnit);
        query.setParameter("letter", letter);
        query.setParameter("line", line);

        List<NcSerialMaster> serialList = query.list();

        return serialList;
    }

    public List<Nonconform> getRemainingOpenNcPerSerial(Long closingNcsn, String sn, String aBusinessUnit) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append(" SELECT NONCONFORM.* FROM NONCONFORM   ");
        sql.append(" WHERE BUSINESS_UNIT = :businessUnit ");
        sql.append(" AND NCSN != :closingNcsn AND NC_STATUS != 'VD' AND NC_STATUS != 'CLS' ");
        sql.append(" AND NCSN IN (SELECT NC_SERIAL_MASTER.NCSN  FROM NC_SERIAL_MASTER WHERE NC_SERIAL_MASTER.SN = :sn AND BUSINESS_UNIT = :businessUnit) ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(Nonconform.class);

        query.setParameter("closingNcsn", closingNcsn);
        query.setParameter("businessUnit", aBusinessUnit);
        query.setParameter("sn", sn);

        List<Nonconform> nonconformList = query.list();

        return nonconformList;
    }

    public List<NcSerialMaster> getNcSerialMaster(String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(NcSerialMaster.class, conditions);
    }

    public List<NcSerialDisp> getNcSerialDispList(Long ncsn, String ncLetter, List<Long> ncTransactSnList, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncLetter", ncLetter));
        conditions.add(new QueryCondition(ConditionType.IN, "ncTransactSn", ncTransactSnList));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(NcSerialDisp.class, conditions);
    }

    public List<NcSerialCls> getNcSerialClsList(long ncsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return queryList(NcSerialCls.class, conditions);
    }

    public List<NcWorkflowHoldSerialsDTO> getNcWorkFlowHoldSerials(String operationCode, Long stepOrder, Long stepOrderSub,
                                                                   List<String> serialList, List<String> ncStatusList,
                                                                   List<String> businessUnitList, String moduleType, String partNumber) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT \n");
        sql.append("	nsm.SN, \n");
        sql.append("	non.NCNUMBER, \n");
        sql.append("	non.NC_STATUS, \n");
        sql.append("	non.NC_TYPE, \n");
        sql.append("    non.BUSINESS_UNIT, \n");
        sql.append("	non.NC_TYPE_REV, \n");
        sql.append("	non.STEP_ORDER, \n");
        sql.append("	non.STEP_ORDER_SUB, \n");
        sql.append("	non.HOLD_STEP_ORDER, \n");
        sql.append("	non.HOLD_STEP_ORDER_SUB, \n");
        sql.append("	non.REWORK_STEP_ORDER, \n");
        sql.append("	non.REWORK_STEP_ORDER_SUB \n");
        sql.append("FROM \n");
        sql.append("	NONCONFORM non \n");
        sql.append("LEFT JOIN NC_SERIAL_MASTER nsm ON \n");
        sql.append("	nsm.NCSN = non.NCSN AND nsm.BUSINESS_UNIT = non.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN NC_TYPE_HIST nct ON \n");
        sql.append("	nct.TYPE_CODE = non.NC_TYPE AND nct.TYPE_REV = non.NC_TYPE_REV AND nct.BUSINESS_UNIT = non.BUSINESS_UNIT \n");
        sql.append("WHERE \n");
        if (!isNull(serialList) && serialList.size() > 0) {
            sql.append("	nsm.SN IN ( :serialList ) \n");
        } else {
            sql.append("    1 = 0 \n");
        }
        sql.append("	AND nct.ENABLE_NC_HOLD = 'T' \n");
        sql.append("	AND (nct.MOVE_CCA_TO_CLS = 'F' OR non.NC_STATUS <> 'WCA') \n");
        if(!StringHelper.isNullorEmpty(partNumber)) {
            sql.append("	AND non.NC_PN = :partNumber \n");
        }

        sql.append("    AND ( \n");
        if (isNull(stepOrder)) {
            sql.append("	      (non.STEP_ORDER is null \n");
        } else {
            sql.append("	      (non.STEP_ORDER = :stepOrder \n");
        }
        if (isNull(stepOrderSub)) {
            sql.append("	      AND non.STEP_ORDER_SUB is null) \n");
        } else {
            sql.append("	      AND non.STEP_ORDER_SUB <= :stepOrderSub) \n");
        }
        if (!isNull(stepOrder)) {
            sql.append("         OR \n");
            sql.append("	      (non.HOLD_STEP_ORDER < :stepOrder) \n");
        }
        sql.append("        ) \n");

        if (!isNull(ncStatusList) && ncStatusList.size() > 0) {
            sql.append("	AND non.NC_STATUS NOT IN ( :ncStatusList ) \n");
        } else {
            sql.append("    AND 1 = 0 \n");
        }
        if (!isNull(businessUnitList) && businessUnitList.size() > 0) {
            sql.append("	AND nsm.BUSINESS_UNIT IN ( :businessUnitList ) \n");
        } else {
            sql.append("    AND 1 = 0 \n");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        if (!isNull(stepOrder)) {
            query.setParameter("stepOrder", stepOrder);
        }
        if (!isNull(stepOrderSub)) {
            query.setParameter("stepOrderSub", stepOrderSub);
        }
        if (!isNull(serialList) && serialList.size() > 0) {
            query.setParameterList("serialList", serialList);
        }
        if (!isNull(ncStatusList) && ncStatusList.size() > 0) {
            query.setParameterList("ncStatusList", ncStatusList);
        }
        if (!isNull(businessUnitList) && businessUnitList.size() > 0) {
            query.setParameterList("businessUnitList", businessUnitList);
        }
        if(!StringHelper.isNullorEmpty(partNumber)) {
            query.setParameter("partNumber", partNumber);
        }

        List<Object[]> queryResult = query.list();
        List<NcWorkflowHoldSerialsDTO> ncWorkflowHoldSerialsList = queryResult.stream()
                .map(x -> new NcWorkflowHoldSerialsDTO(x))
                .collect(Collectors.toList());

        return ncWorkflowHoldSerialsList;
    }

    public List<NcWorkflowHoldSerialsDTO> getNcWorkFlowHoldSerials( List<Long> ncsnList, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT \n");
        sql.append("	nsm.SN, \n");
        sql.append("	non.NCNUMBER, \n");
        sql.append("	non.NC_STATUS, \n");
        sql.append("	non.NC_TYPE, \n");
        sql.append("    non.BUSINESS_UNIT, \n");
        sql.append("	non.NC_TYPE_REV, \n");
        sql.append("	non.STEP_ORDER, \n");
        sql.append("	non.STEP_ORDER_SUB, \n");
        sql.append("	non.HOLD_STEP_ORDER, \n");
        sql.append("	non.HOLD_STEP_ORDER_SUB, \n");
        sql.append("	non.REWORK_STEP_ORDER, \n");
        sql.append("	non.REWORK_STEP_ORDER_SUB \n");
        sql.append("FROM \n");
        sql.append("	NONCONFORM non \n");
        sql.append("LEFT JOIN NC_SERIAL_MASTER nsm ON \n");
        sql.append("	nsm.NCSN = non.NCSN \n");
        sql.append("LEFT JOIN NC_TYPE_HIST nct ON \n");
        sql.append("	nct.TYPE_CODE = non.NC_TYPE AND nct.TYPE_REV = non.NC_TYPE_REV \n");
        sql.append("WHERE \n");
        if (!isNull(ncsnList) && ncsnList.size() > 0) {
            sql.append("	non.NCSN IN :ncsnList \n");
        } else {
            sql.append("    1 = 0 \n");
        }
        sql.append("	AND nct.ENABLE_NC_HOLD = 'T' \n");
        sql.append("	AND (nct.ACTIVATE_NCA = 'F' OR non.NC_STATUS <> 'WCA') \n");
        sql.append("	AND non.BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        if (!isNull(ncsnList) && ncsnList.size() > 0) {
            query.setParameterList("ncsnList", ncsnList);
        }
        if (!StringHelper.isNullorEmpty(businessUnit)) {
            query.setParameter("businessUnit", businessUnit);
        }

        List<Object[]> queryResult = query.list();
        List<NcWorkflowHoldSerialsDTO> ncWorkflowHoldSerialsList = queryResult.stream()
                .map(x -> new NcWorkflowHoldSerialsDTO(x))
                .collect(Collectors.toList());

        return ncWorkflowHoldSerialsList;
    }

    private void createOrUpdateRiSerialFromRiTransact(Session session, RiTransact riTransact) {
        List<RiSerial> riSerialList = riSerialsDAO.getRiSerialList(session, riTransact.getReceiverNum(), riTransact.getPartNumber(),
                riTransact.getBeginningSn(), riTransact.getBusinessUnit(), "");
        if (riSerialList == null || riSerialList.size() == 0) {
            RiSerial riSerial = riSerialsDAO.prepareNewRiSerialFromRiTransact(riTransact);
            riSerialsDAO.saveSISerials(session, riSerial);
        } else {
            RiSerial riSerial = riSerialList.get(0);
            if ("I".equals(riSerial.getRStatus())) {
                riSerial.setRStatus("A");
                riSerialsDAO.saveSISerials(session, riSerial);
            }
        }
    }

    public List<Nonconform> getLinkedNcRecordList(String businessUnit, String modLinkFrom, Long modLinkSn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "modLinkFrom", modLinkFrom));
        conditions.add(new QueryCondition(ConditionType.EQ, "modLinkSn", modLinkSn));
        conditions.add(new QueryCondition(ConditionType.NOT_IN, "ncStatus", "VD"));
        return queryList(Nonconform.class, conditions);
    }

    public List<String> getSerialNumberListOfNCDataByLetter(Long ncsn, String ncLetter, String businessUnit, Session session) throws Exception {

        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT DISTINCT A.SN");
        sql.append(" FROM NC_SERIAL_MASTER A \n");
        sql.append(" JOIN NC_SERIAL_CLS C\n");
        sql.append(" ON C.BUSINESS_UNIT = A.BUSINESS_UNIT and C.NCSN = A.NCSN and C.NC_TRANSACT_SN = A.NC_TRANSACT_SN\n");
        sql.append(" JOIN NC_SERIAL_DISP B \n");
        sql.append(" ON A.NCSN = B.ncsn and A.NC_TRANSACT_SN = B.NC_TRANSACT_SN AND A.BUSINESS_UNIT = B.BUSINESS_UNIT\n");
        sql.append(" AND A.BUSINESS_UNIT = :businessUnit AND B.NC_LETTER = :ncLetter and A.NCSN = :NCSN");
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameter("ncLetter", ncLetter);
        query.setParameter("NCSN", ncsn);

        List<String> serialNumberList = query.list();
        return serialNumberList;
    }

    public List<Nonconform> getLinkedNcRecordListIgnoringStatus(String businessUnit, String modLinkFrom, Long modLinkSn, Session session) {
        List<QueryCondition> conditions = new ArrayList<>();
        if(isNull(session)) {
            session = sessionFactory.getCurrentSession();
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "modLinkFrom", modLinkFrom));
        conditions.add(new QueryCondition(ConditionType.EQ, "modLinkSn", modLinkSn));
        return queryList(Nonconform.class, conditions, session);
    }


    public List<SnUpperLevel> getUpperLevelDataByPnSnCombination(String partNumber, String serialNumber, String businessUnit, Session session) {

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SnUpperLevel> criteria = builder.createQuery(SnUpperLevel.class);
        Root<SnUpperLevel> root = criteria.from(SnUpperLevel.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), businessUnit),
                builder.equal(root.get("ulPartNumber"), partNumber),
                builder.equal(root.get("ulSerialNumber"), serialNumber),
                builder.equal(root.get("RStatus"), "A")
        );

        return session.createQuery(criteria).getResultList();

    }

    public List<NCLetterDTO> getNonconformanceLetterInfo(List<String> businessUnits, Long ncsn) throws Exception{
        if (businessUnits == null){
            return null;//Malformed input.
        }
        if (ncsn == null){
            ncsn = (long)0;
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT NCL.NC_LETTER, NCL.LINE_QTY, NCL.DEFECT_QTY, NCL.DEFECT_CODE, GDFC.DEF_LONG_DESC, ");
        sql.append("NCL.PROCESS_CODE, GPC.PROCESS_DESC, NCL.DEFECT_LOCATION, NCD.DISP_PN, NCD.DISP_PN_SN, ");
        sql.append("NCD.REFERENCE_DESIGNATOR, NCD.CHILD_DOC_NCSN, NCD.LINE_QTY AS NCD_LINE_QTY, NCD.COST_OF_QUALITY, ");
        sql.append("NCD.DISPOSITION, GDC.DIS_LONG_DESC, NCD.CAUSE_CODE, GCC.CAUSE_LONG_DESC, NCD.DETAIL_TASK_PLAN_REQ, ");
        sql.append("NCLS.PHYSICAL_QTY, NCD.DISP_MTSN, NCLS.CLOSE_MTSN, NCLS.ATTACHMENT_GRP, NCLS.NCLINE_CLS_PK, ");
        sql.append("NCLS.LINE_NUMBER, NCL.NCLINE_MTSN, NCL.ATTACHMENT_GRP as NCLINE_ATTACHMENT_GRP, ");
        sql.append("NCD.ATTACHMENT_GRP as NCLINED_ATTACHMENT_GRP, ");
        sql.append("(SELECT NC_STATUS FROM NONCONFORM N WHERE N.NCSN = NCD.CHILD_DOC_NCSN AND N.BUSINESS_UNIT = NCD.BUSINESS_UNIT) AS CHILD_STATUS, ");
        sql.append("NCLS.REVISION \n");
        sql.append("FROM NCLINE NCL \n");
        sql.append("LEFT OUTER JOIN G_DEFECT_CODES GDFC \n");
        sql.append("  ON (GDFC.DEFECT_CODE = NCL.DEFECT_CODE) \n");
        sql.append("  AND (GDFC.BUSINESS_UNIT IN :businessUnits) \n");
        sql.append("LEFT OUTER JOIN G_PROCESS_CODES GPC \n");
        sql.append("  ON (GPC.PROCESS_CODE = NCL.PROCESS_CODE) \n");
        sql.append("  AND (GPC.BUSINESS_UNIT IN :businessUnits) \n");
        sql.append("LEFT JOIN NCLINE_D NCD \n");
        sql.append("  ON (NCD.NCSN = NCL.NCSN) \n");
        sql.append("  AND (NCD.BUSINESS_UNIT = NCL.BUSINESS_UNIT) \n");
        sql.append("  AND (NCD.NC_LETTER = NCL.NC_LETTER) \n");
        sql.append("LEFT OUTER JOIN G_DISP_CODES GDC \n");
        sql.append("  ON (GDC.DIS_CODE = NCD.DISPOSITION) \n");
        sql.append("  AND (GDC.BUSINESS_UNIT IN :businessUnits) \n");
        sql.append("LEFT OUTER JOIN G_CAUSE_CODES GCC \n");
        sql.append("  ON (GCC.CAUSE_CODE = NCD.CAUSE_CODE) \n");
        sql.append("  AND (GCC.BUSINESS_UNIT IN :businessUnits) \n");
        sql.append("  LEFT JOIN NCLINE_CLS NCLS ON (NCLS.NCSN = NCL.NCSN) \n");
        sql.append("  AND (NCLS.NC_LETTER = NCL.NC_LETTER) \n");
        sql.append("  AND (NCLS.BUSINESS_UNIT = NCL.BUSINESS_UNIT) \n");
        sql.append("  AND (NCLS.LINE_NUMBER = NCD.LINE_NUMBER) \n");
        sql.append("WHERE NCL.NCSN = :ncsn \n");
        sql.append("AND NCL.BUSINESS_UNIT = :businessUnit \n");
        sql.append("ORDER BY NCL.NC_LETTER, NCLS.LINE_NUMBER \n");

        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        //Add parameters in:
        query.setParameter("businessUnit", businessUnits.get(0));
        query.setParameterList("businessUnits", businessUnits);
        query.setParameter("ncsn", ncsn);

        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();

        //Convert query response to return type:
        List<NCLetterDTO> response = new ArrayList();
        for (Object[] queryResponse : queryResponseList) {
            response.add(new NCLetterDTO(queryResponse));
        }
        return response;
    }
    public List<NcSerialList> getNcSerialList(String busUnit, String partNumber, List<String> serialNumberList){
        StringBuilder sql = new StringBuilder(512);

        // To handle more than 2100 serials in List
        List<String> serialNumbersWithQuote = new ArrayList<>();
        for (String serialNumber : serialNumberList) {
            serialNumbersWithQuote.add(StringHelper.stringToSQLString(serialNumber));
        }

        sql.append("SELECT \n");
        sql.append("NONCONFORM.NCNUMBER, \n");
        sql.append("NONCONFORM.NC_PN, \n");
        sql.append("NONCONFORM.NC_STATUS, \n");
        sql.append("NC_SERIAL_MASTER.SN, \n");
        sql.append("NONCONFORM.NC_DATE_CREAT, \n");
        sql.append("NONCONFORM.NCSN \n");
        sql.append("FROM NONCONFORM \n");
        sql.append("INNER JOIN NC_SERIAL_MASTER ON (NONCONFORM.NCSN = NC_SERIAL_MASTER.NCSN) ");
        sql.append("AND (NONCONFORM.BUSINESS_UNIT = NC_SERIAL_MASTER.BUSINESS_UNIT) \n");

        sql.append("WHERE NONCONFORM.BUSINESS_UNIT = :busUnit \n");
        sql.append("AND (NONCONFORM.NC_PN = :partNumber) \n");
        sql.append("AND (NONCONFORM.NC_STATUS <> 'VD') \n");
        sql.append("AND " + getInClause("NC_SERIAL_MASTER.SN", serialNumbersWithQuote) + " \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("busUnit", busUnit);
        query.setParameter("partNumber", partNumber);
        List<Object[]> queryResponse = query.list();
        List<NcSerialList> response = new ArrayList<>();
        for (Object[] item : queryResponse) {
            NcSerialList dto = new NcSerialList();
            dto.setNcnumber((String) item[0]);
            dto.setNcPn((String) item[1]);
            dto.setNcStatus((String) item[2]);
            dto.setSn((String) item[3]);
            dto.setNcDateCreat((Date) item[4]);
            dto.setNcsn(Long.parseLong(item[5].toString()));
            response.add(dto);
        }
        return response;
    }

    public List<Nonconform> getNonconformListByWorkorder(List<String> businessUnits, String workOrder, String partNumber, long stepOrder) {
        List<QueryCondition> conditions = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncPn", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "stepOrder", stepOrder));

        return queryList(Nonconform.class, conditions, session);
    }
    public List<NcSerialList> getNcSerialList(List<String> busUnitList, String partNumber, String serialNumber){
        StringBuilder sql = new StringBuilder(512);

        sql.append("SELECT \n");
        sql.append("NONCONFORM.NCSN, \n");
        sql.append("NONCONFORM.NC_PN, \n");
        sql.append("NONCONFORM.NC_STATUS, \n");
        sql.append("NC_SERIAL_MASTER.SN, \n");
        sql.append("NONCONFORM.NC_DATE_CREAT \n");
        sql.append("FROM NONCONFORM \n");
        sql.append("INNER JOIN NC_SERIAL_MASTER ON (NONCONFORM.NCSN = NC_SERIAL_MASTER.NCSN) ");
        sql.append("AND (NONCONFORM.BUSINESS_UNIT = NC_SERIAL_MASTER.BUSINESS_UNIT) \n");

        sql.append("WHERE NONCONFORM.BUSINESS_UNIT IN :busUnitList \n");
        if (!StringHelper.isNullorEmpty(partNumber)) {
            sql.append("AND (NONCONFORM.NC_PN = :partNumber) \n");
        }
        sql.append("AND (NC_SERIAL_MASTER.SN = :serialNumber) \n");


        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("busUnitList", busUnitList);
        if (!StringHelper.isNullorEmpty(partNumber)) {
            query.setParameter("partNumber", partNumber);
        }
        query.setParameter("serialNumber", serialNumber);
        List<Object[]> queryResponse = query.list();
        List<NcSerialList> response = new ArrayList<>();
        for (Object[] item : queryResponse) {
            NcSerialList dto = new NcSerialList();
            dto.setNcsn(((Number) item[0]).longValue());
            dto.setNcPn((String) item[1]);
            dto.setNcStatus((String) item[2]);
            dto.setSn((String) item[3]);
            dto.setNcDateCreat((Date) item[4]);
            response.add(dto);
        }
        return response;
    }

    public List<NcSerialList> getNcSerialList(List<String> busUnitList, String partNumber, List<String> serialNumberList){
        StringBuilder sql = new StringBuilder(512);

        // To handle more than 2100 serials in List
        List<String> serialNumbersWithQuote = new ArrayList<>();
        for (String serialNumber : serialNumberList) {
            serialNumbersWithQuote.add(StringHelper.stringToSQLString(serialNumber));
        }

        sql.append("SELECT \n");
        sql.append("NONCONFORM.NCSN, \n");
        sql.append("NONCONFORM.NC_PN, \n");
        sql.append("NONCONFORM.NC_STATUS, \n");
        sql.append("NC_SERIAL_MASTER.SN, \n");
        sql.append("NONCONFORM.NC_DATE_CREAT \n");
        sql.append("FROM NONCONFORM \n");
        sql.append("INNER JOIN NC_SERIAL_MASTER ON (NONCONFORM.NCSN = NC_SERIAL_MASTER.NCSN) ");
        sql.append("AND (NONCONFORM.BUSINESS_UNIT = NC_SERIAL_MASTER.BUSINESS_UNIT) \n");

        sql.append("WHERE NONCONFORM.BUSINESS_UNIT IN :busUnitList \n");
        if (!StringHelper.isNullorEmpty(partNumber)) {
            sql.append("AND (NONCONFORM.NC_PN = :partNumber) \n");
        }
        sql.append("AND " + getInClause("NC_SERIAL_MASTER.SN", serialNumbersWithQuote) + " \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("busUnitList", busUnitList);
        if (!StringHelper.isNullorEmpty(partNumber)) {
            query.setParameter("partNumber", partNumber);
        }
        List<Object[]> queryResponse = query.list();
        List<NcSerialList> response = new ArrayList<>();
        for (Object[] item : queryResponse) {
            NcSerialList dto = new NcSerialList();
            dto.setNcsn(((Number) item[0]).longValue());
            dto.setNcPn((String) item[1]);
            dto.setNcStatus((String) item[2]);
            dto.setSn((String) item[3]);
            dto.setNcDateCreat((Date) item[4]);
            response.add(dto);
        }
        return response;
    }

    public Boolean getMarkNoNaAppr(Session session, long ncsn, String businessUnit, List<String> buList) {
        if(session == null){
            session = sessionFactory.getCurrentSession();
        }
        StringBuilder sql = new StringBuilder(2048);
        sql.append(
                " SELECT 1 FROM G_DISP_CODES GDC, NCLINE_D NC  " +
                        " WHERE GDC.BUSINESS_UNIT IN (:buList) " +
                        " AND NC.BUSINESS_UNIT = :businessUnit " +
                        " AND NC.NCSN = :ncsn " +
                        " AND NC.DISPOSITION = GDC.DIS_CODE " +
                        " AND GDC.MARK_NO_NA_APPR = 'T' "
        );
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("ncsn", ncsn);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("buList", buList);
        return !query.list().isEmpty();
    }

    void updateNcLine(Session session, NcKeyDataUpdateDTO ncKeyData, String businessUnit) throws Exception {
        List<QueryCondition> conditions;
        conditions = new ArrayList<>();
        conditions.add(new BaseDAO.QueryCondition(ConditionType.EQ, "dispPnSn", ncKeyData.getOldSerialNum()));
        conditions.add(new BaseDAO.QueryCondition(ConditionType.EQ, "ncsn", ncKeyData.getNcsn()));
        conditions.add(new BaseDAO.QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<Ncline> nclines = queryList(Ncline.class, conditions, session);
        for(Ncline ncline : nclines) {
            ncline.setDispPnSn(ncKeyData.getNewSerialNum());
            ncline.setRevision(ncline.getRevision() + 1);
            NclineHist nclineHist = new NclineHist();
            copyProperties(ncline, nclineHist);
            session.update(ncline);
            session.save(nclineHist);
        }
    }

    void updateNcLineD(Session session, NcKeyDataUpdateDTO ncKeyData, String businessUnit) throws Exception {
        List<QueryCondition> conditions;
        conditions = new ArrayList<>();
        conditions.add(new QueryCondition(BaseDAO.ConditionType.EQ, "dispPnSn", ncKeyData.getOldSerialNum()));
        conditions.add(new QueryCondition(BaseDAO.ConditionType.EQ, "ncsn", ncKeyData.getNcsn()));
        conditions.add(new QueryCondition(BaseDAO.ConditionType.EQ, "businessUnit", businessUnit));
        List<NclineD> nclineDs = queryList(NclineD.class, conditions, session);
        for(NclineD nclineD : nclineDs) {
            nclineD.setDispPnSn(ncKeyData.getNewSerialNum());
            nclineD.setRevision(nclineD.getRevision() + 1);
            NclineDHist nclineDHist = new NclineDHist();
            copyProperties(nclineD, nclineDHist);
            session.update(nclineD);
            session.save(nclineDHist);
        }
    }

    void updateSNTrans(Session session, NcKeyDataUpdateDTO ncKeyData, String businessUnit) throws Exception {
        List<QueryCondition> conditions;
        conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "serialnum", ncKeyData.getOldSerialNum()));
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncKeyData.getNcsn()));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        SnTransHist snTransHist = querySingle(session, SnTransHist.class, conditions);
        if(snTransHist != null) {
            snTransHist.setSerialnum(ncKeyData.getNewSerialNum());
            snTransHist.setDateCode(ncKeyData.getDateCode());
            snTransHist.setHeatCode(ncKeyData.getHeatCode());
            snTransHist.setLotCode(ncKeyData.getLotCode());
            snTransHist.setTraceCode(ncKeyData.getTraceCode());
            snTransHist.setRevision(snTransHist.getRevision() + 1);
            SnTransHistAudit snTransHistAudit = new SnTransHistAudit();
            copyProperties(snTransHist, snTransHistAudit);
            session.save(snTransHistAudit);
            session.update(snTransHist);
        }
    }

    public List<NonconformHist> getNcHistByPhyAccountabilityStatus(String ncNumber, String businessUnit, String status) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncnumber", ncNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "checkedStatus", status));

        List<NonconformHist> ncHistList = queryList(NonconformHist.class, conditions);
        return ncHistList;
    }

    private void ncSelectForTraceableConfiguration(StringBuilder sb){
        sb.append( "SELECT DISTINCT NONCONFORM.NC_SUPPLIER, \n" );
        sb.append( "NONCONFORM.SITE_CODE, \n" );
        sb.append( "NONCONFORM.NCNUMBER, \n" );
        sb.append( "NONCONFORM.NC_TYPE, \n" );
        sb.append( "NONCONFORM.NC_STATUS, \n" );
        sb.append( "NONCONFORM.NC_PN, \n" );
        sb.append( "NONCONFORM.NC_SUMMARY, \n" );
        sb.append( "NONCONFORM.NC_PO, \n" );
        sb.append( "NONCONFORM.NC_LN, \n" );
        sb.append( "NONCONFORM.RELEASE_NUM, \n" );
        sb.append( "NONCONFORM.DATE_CHECKED_OUT, \n" );
        sb.append( "NONCONFORM.CHECKED_OUT_BY, \n" );
        sb.append( "NONCONFORM.DATE_CHECKED_IN, \n" );
        sb.append( "NONCONFORM.CHECKED_IN_BY, \n" );
        sb.append( "NONCONFORM.DATE_RELEASED, \n" );
        sb.append( "NONCONFORM.RELEASED_BY, \n" );
        sb.append( "NONCONFORM.CHECKED_STATUS, \n" );
        sb.append( "NONCONFORM.NC_LOT_QTY, \n" );
        sb.append( "NONCONFORM.NC_QTY_NC, \n" );
        sb.append( "NONCONFORM.NC_WHO_RESP, \n" );
        sb.append( "NONCONFORM.NC_INSPECTOR, \n" );
        sb.append( "NONCONFORM.NC_PN_REV, \n" );
        sb.append( "NONCONFORM.NC_BUYER, \n" );
        sb.append( "NONCONFORM.NC_REC_NUM, \n" );
        sb.append( "NONCONFORM.WORK_ORDER, \n" );
        sb.append( "NONCONFORM.NC_COMMODITY, \n" );
        sb.append( "NONCONFORM.NC_FACTORY_CODE, \n" );
        sb.append( "NONCONFORM.NC_LOCATION, \n" );
        sb.append( "NONCONFORM.NC_CONTRACT, \n" );
        sb.append( "NONCONFORM.NC_PROJECT, \n" );
        sb.append( "NONCONFORM.NC_PRIORITY, \n" );
        sb.append( "NONCONFORM.NC_PROGRAMCODE, \n" );
        sb.append( "NONCONFORM.NC_REV, \n" );
        sb.append( "NONCONFORM.PLANNER, \n" );
        sb.append( "NONCONFORM.MANUFACTURER, \n" );
        sb.append( "NONCONFORM.LAST_ESC_LOGINID, \n" );
        sb.append( "NONCONFORM.NEXT_ESC_DATE, \n" );
        sb.append( "NONCONFORM.CUSTOMER_NUMBER, \n" );
        sb.append( "NONCONFORM.NC_DATE_CCA, \n" );
        sb.append( "NONCONFORM.NC_DATE_PRE, \n" );
        sb.append( "NONCONFORM.NC_DATE_APPR, \n" );
        sb.append( "NONCONFORM.DATE_MODIFIED, \n" );
        sb.append( "NONCONFORM.DUE_DATE, \n" );
        sb.append( "NONCONFORM.NC_DOCUMENT_PRIORITY, \n" );
        sb.append( "NONCONFORM.CUSTOMER_NCNUMBER, \n" );
        sb.append( "NONCONFORM.NC_DATE_CREAT, \n" );
        sb.append( "NONCONFORM.NC_DATE_CLS, \n" );
        sb.append( "G_VENDOR.V_NAME, \n" );
        sb.append( "G_ITEM_MASTER.PART_DESC \n" );
    }

    public List<Nonconform> getNcListForTraceableConfiguration(List<Long> ncsnList, String businessUnit) {
        List<Nonconform> ncList = new ArrayList<>();
        if(ncsnList != null && !ncsnList.isEmpty() && businessUnit != null) {
            Session session = sessionFactory.getCurrentSession();
            List<String> excludedStatusList = new ArrayList<>();
            excludedStatusList.add("VD");
            StringBuilder sql = new StringBuilder(2024);
            ncSelectForTraceableConfiguration(sql);
            sql.append("FROM NONCONFORM \n");
            sql.append( " LEFT JOIN G_ITEM_MASTER ON G_ITEM_MASTER.PART_NUMBER = NONCONFORM.NC_PN \n" );
            sql.append( "                        AND G_ITEM_MASTER.BUSINESS_UNIT = :businessUnit  \n" );
            sql.append( "LEFT JOIN G_VENDOR ON NONCONFORM.NC_SUPPLIER=G_VENDOR.V_NUMBER \n" );
            sql.append( "                        AND G_VENDOR.BUSINESS_UNIT = :businessUnit \n" );
            sql.append("WHERE NONCONFORM.NC_STATUS NOT IN (:excludedStatusList) \n");
            sql.append(" AND " + getInClause("ncsn", ncsnList));
            sql.append(" AND NONCONFORM.BUSINESS_UNIT = :businessUnit \n");

            NativeQuery query = session.createNativeQuery(sql.toString());

            query.setParameterList("excludedStatusList", excludedStatusList);
            query.setParameter("businessUnit", businessUnit);
            List<Object[]> qList = query.list();

            for ( Object item[] : qList ) {
                Nonconform newRec = arrayToNcRecordForTraceableConfiguration(item);
                ncList.add( newRec );
            }
        }
        return ncList;
    }
    private Nonconform arrayToNcRecordForTraceableConfiguration(Object item[])
    {
        Nonconform nonconform = new Nonconform();
        nonconform.setNcSupplier( (String)item[0] );
        nonconform.setSiteCode( (String)item[1] );
        nonconform.setNcnumber( (String)item[2] );
        nonconform.setNcType( (String)item[3] );
        nonconform.setNcStatus( (String)item[4] );
        nonconform.setNcPn( (String)item[5] );
        nonconform.setNcSummary( (String)item[6] );
        nonconform.setNcPo( (String)item[7] );
        nonconform.setNcLn( isNull(item[8]) ? null :  ((BigDecimal)item[8]).longValue() );
        nonconform.setReleaseNum( isNull(item[9]) ? null :  ((BigDecimal)item[9]).longValue() );
        nonconform.setDateCheckedOut( (Date)item[10] );
        nonconform.setCheckedOutBy( (String)item[11] );
        nonconform.setDateCheckedIn( (Date)item[12] );
        nonconform.setCheckedInBy( (String)item[13] );
        nonconform.setDateReleased( (Date)item[14] );
        nonconform.setReleasedBy( (String)item[15] );
        nonconform.setCheckedStatus( (String)item[16] );
        nonconform.setNcLotQty( (BigDecimal) item[17] );
        nonconform.setNcQtyNc( (BigDecimal) item[18] );
        nonconform.setNcWhoResp( (String)item[19] );
        nonconform.setNcInspector( (String)item[20] );
        nonconform.setNcPnRev( (String)item[21] );
        nonconform.setNcBuyer( (String)item[22] );
        nonconform.setNcRecNum( (String)item[23] );
        nonconform.setWorkOrder( (String)item[24] );
        nonconform.setNcCommodity( (String)item[25] );
        nonconform.setNcFactoryCode( (String)item[26] );
        nonconform.setNcLocation( (String)item[27] );
        nonconform.setNcContract( (String)item[28] );
        nonconform.setNcProject( (String)item[29] );
        nonconform.setNcPriority( (String)item[30] );
        nonconform.setNcProgramcode( (String)item[31] );
        nonconform.setNcRev( (String)item[32] );
        nonconform.setPlanner( (String)item[33] );
        nonconform.setManufacturer( (String)item[34] );
        nonconform.setLastEscLoginid( (String)item[35] );
        nonconform.setNextEscDate( (Date)item[36] );
        nonconform.setCustomerNumber( (String)item[37] );
        nonconform.setNcDateCca( (Date)item[38] );
        nonconform.setNcDatePre( (Date)item[39] );
        nonconform.setNcDateAppr( (Date)item[40] );
        nonconform.setDateModified( (Date)item[41] );
        nonconform.setDueDate( (Date) item[42] );
        nonconform.setNcDocumentPriority( (String)item[43] );
        nonconform.setCustomerNcnumber( (String)item[44] );
        nonconform.setNcDateCreat( (Date)item[45] );
        nonconform.setNcDateCls( (Date)item[46] );
        nonconform.setSupplierName( (String)item[47] );
        nonconform.setNcPnDesc( (String)item[48] );
        return nonconform;
    }

    public String getNcCountCreatedBeforeDate(Long months, String ncPn, String businessUnit, Long ncsn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncPn", ncPn));
        conditions.add(new QueryCondition(ConditionType.NE, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.NOT_IN, "ncStatus", "VD"));

        Date currentDate = dateUtils.getCurrentUTCDate();
        Date startDateOfMonth = DateUtils.getFirstDateOfMonth(DateUtils.getYearFromDate(currentDate),
                DateUtils.getMonthFromDate(currentDate));
        Date filterDate = DateUtils.addOrSubtractMonths(startDateOfMonth, -Math.toIntExact(months));
        conditions.add(new QueryCondition(ConditionType.GT, "ncDateCreat", filterDate));
        return String.valueOf(queryList(Nonconform.class, conditions).size());
    }

    public String getNcPartNumber(long ncsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<String> criteria = builder.createQuery(String.class);
        Root<Nonconform> root = criteria.from(Nonconform.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("ncsn"), ncsn));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));

        predicates.add(builder.equal(root.get("ncsn"), ncsn));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));

        criteria.select(root.get("ncPn")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        return session.createQuery(criteria).getSingleResult();
    }

    public List<SupplierPOLineDTO> getSupplierPOList(String partNumber) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);
        sql.append( "SELECT DISTINCT \n" );
        sql.append( "    RI.SUPPLIER, GV.V_NAME, RI.PO_NUMBER, RI.LINE_NUMBER, \n" );
        sql.append( "    RI.LOT_QTY, RI.WDS_PROJECT, RI.DATE_REC \n" );
        sql.append( "FROM \n" );
        sql.append( "    RI_RECORD RI, G_VENDOR GV \n" );
        sql.append( "WHERE \n" );
        sql.append( "    (RI.SUPPLIER = GV.V_NUMBER) \n" );
        sql.append( "    AND (PART_NUMBER = :part) \n" );
        sql.append( "    AND (SUPPLIER <> ' ') \n" );
        sql.append( "    AND (PO_NUMBER <> ' ') \n" );
        sql.append( "    AND (LINE_NUMBER <> 0) \n" );
        sql.append( "ORDER BY \n" );
        sql.append( "    SUPPLIER \n" );
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("part", partNumber);
        List<Object[]> resultList = query.list();
        List<SupplierPOLineDTO> supplierPOLineDTOList = new ArrayList<>();
        for(Object[] objList: resultList) {
            SupplierPOLineDTO supplierPOLineDTO = new SupplierPOLineDTO(objList);
            supplierPOLineDTOList.add(supplierPOLineDTO);
        }
        return supplierPOLineDTOList;
    }
    public List<NcSerialDisp> getNcSerialDispListByNcTransactSn(long ncsn, List<Long> ncTransactSnList, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.IN, "ncTransactSn", ncTransactSnList));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<NcSerialDisp> record = queryList(NcSerialDisp.class, conditions);
        return record;
    }
}
