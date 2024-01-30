// LINT_TAG EF90308B8F7B5593C8D3F449574AFF551462AD6BB66FB52910724BA036988629
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostVendorPartStatus;
import com.tiptech.tipqadatamodel.domain.SrPartNumStatusAuditExt;
import com.tiptech.tipqadatamodel.domain.SrPartNumberStatus;
import com.tiptech.tipqadatamodel.domain.SrPartNumberStatusAudit;
import com.tiptech.tipqadatamodel.domain.TipQaAslOut;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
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

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;

import static java.util.Objects.isNull;

/**
 * @author Dhaivat
 */
@Repository(value = "SrPartNumberStatusDAO")
@Transactional
public class SrPartNumberStatusDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(SrPartNumberStatusDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;

    public SrPartNumberStatusDAO() {
    }

    public SrPartNumberStatus getPartStatusRecord(String partNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        try {
            return querySingle(session, SrPartNumberStatus.class, conditions);
        } catch (Exception e) {
            return null;
        }
    }

    public SrPartNumberStatus getPartStatusRecord(String supplierNumber,
                                                  String partNumber,
                                                  String siteCode,
                                                  String businessUnit,
                                                  String hostOrganization) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "supplierNumber", supplierNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "hostOrganization", hostOrganization));
        SrPartNumberStatus partNumberStatus = querySingle(session, SrPartNumberStatus.class, conditions);
        return partNumberStatus;
    }

    private SrPartNumberStatusAudit makePartNumStatusAuditRecord(SrPartNumberStatus srPartNumberStatus,
                                                                 long supplierRevision,
                                                                 EnumTypes.SR_UPDATE_TYPE recordStatus) {
        SrPartNumberStatusAudit audit = new SrPartNumberStatusAudit();
        BeanUtils.copyProperties(srPartNumberStatus, audit);
        audit.setSrPartNumStatusAuditPk(0);
        audit.setUpdateType(recordStatus.getValue());
        SrPartNumStatusAuditExt ext = new SrPartNumStatusAuditExt();
        ext.setSrPartNumberStatusPk(srPartNumberStatus.getSrPartNumberStatusPk());
        ext.setSrPartNumStatusAuditPk(0L);
        ext.setUsesSubTierSuppliers(srPartNumberStatus.getUsesSubTierSuppliers());
        ext.setSupplierRevision(supplierRevision);
        ext.setSrPartNumberStatusAudit(audit);
        audit.setSrPartNumStatusAuditExt(ext);
        return audit;
    }

    public Boolean updateSmRecord(SrPartNumberStatus smRecord, long supplierRevision) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            EnumTypes.SR_UPDATE_TYPE recordStatus = smRecord.getSrPartNumberStatusPk() == 0 ? EnumTypes.SR_UPDATE_TYPE.ADDED: EnumTypes.SR_UPDATE_TYPE.UPDATED;
            session.saveOrUpdate(smRecord);
            session.save(makePartNumStatusAuditRecord(smRecord, supplierRevision, recordStatus));
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    public Boolean deletePartNumberStatus(SrPartNumberStatus smRecord, long supplierRevision, String currentUser, Date dateRevised) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            SrPartNumberStatusAudit audit = makePartNumStatusAuditRecord(smRecord, supplierRevision, EnumTypes.SR_UPDATE_TYPE.DELETED);
            audit.setDateModified(dateRevised);
            audit.setWhoModified(currentUser);
            session.save(audit);
            session.delete(smRecord);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    public List<SrPartNumberStatus> getPNStatuses(String supplierNumber, String siteCode, String businessUnit) { 
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "supplierNumber", supplierNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCode));
        List response = queryList(SrPartNumberStatus.class, conditions, session);
        return response;
    }
    
    public boolean migratePnStatus(Session session, String supplierNumber, String defaultSiteCode, String siteCode,
                                   String businessUnit, List<SrPartNumberStatus> pnStatuses, List<String> pnListForStatuses,
                                   long supplierRevision) {

        boolean response = false;
        try {
            for (SrPartNumberStatus pnStatus : pnStatuses) {
                String partNumber = pnStatus.getPartNumber();
                if (!pnListForStatuses.contains(partNumber)) {
                    SrPartNumberStatus pnStatusWithSite = new SrPartNumberStatus();
                    BeanUtils.copyProperties(pnStatus, pnStatusWithSite);
                    pnStatusWithSite.setSiteCode(siteCode);
                    session.save(pnStatusWithSite);
                    session.save(makePartNumStatusAuditRecord(pnStatusWithSite, supplierRevision, EnumTypes.SR_UPDATE_TYPE.ADDED));
                }
            }
            response = true;
        } catch (Throwable e) {
            response = false;
            logger.error(e.getMessage(), e);
            throw e;
        }
        
        return response;
    }
    
    public GHostVendorPartStatus getGHostVendorPartStatus(String supplierNumber, String partNumber, String businessUnit, String siteCode, String hostOrganization) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "supplierNumber", supplierNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCode));
        if (!StringHelper.isNullorEmpty(hostOrganization)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "hostOrganizationPart", hostOrganization));
        }

        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "GHostVendorPartStatusPk"));
        List<GHostVendorPartStatus> results = queryList(GHostVendorPartStatus.class, conditions, orderConditions);
        if(isNull(results) || results.size() == 0) {
            return null;
        }
        return results.get(0);
    }

    public Boolean updateGHostVendorPartStatus(GHostVendorPartStatus gHostVendorPartStatus) {
        Transaction tx = null;
        ZNextId zNextIdGHostVendorPartStatus = null;
        if (gHostVendorPartStatus.getTransId() == 0) {
            zNextIdGHostVendorPartStatus = getNext("G_HOST_VENDOR_PART_STATUS", gHostVendorPartStatus.getBusinessUnit(), "TRANS_ID");
            gHostVendorPartStatus.setTransId(zNextIdGHostVendorPartStatus.getNextId());
        }
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(gHostVendorPartStatus);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    public List<TipQaAslOut> getTipQAASLRecords(String businessUnit, String hostOrganization, String mrpType, String interfaceTimeZoneId) {
        List<String> hostOrganizationList = new ArrayList<>();
        if(hostOrganization != null) {
            hostOrganizationList = Arrays.asList(hostOrganization.split(";"));
        }
        StringBuilder sb = new StringBuilder();
        sb.append(" select Distinct GHVS.G_HOST_VENDOR_PART_STATUS_PK, GHVS.TRANS_ID, GHVS.SUPPLIER_NUMBER, GHVS.SITE_CODE, GHVS.PART_NUMBER,")
                .append(" GHVS.SUPPLIER_STATUS, GHVS.BUSINESS_UNIT, GHVS.HOST_MRP_TYPE, GHVS.HOST_ORGANIZATION_ASL, GHVS.HOST_TRANS_DATE, GHVS.TRANSTAT,")
                .append(" GHVS.TRANS_TYPE, GHVS.HOST_ORGANIZATION_PART, GHVS.HOST_ORGANIZATION_VENDOR, GHVS.ERROR_MSG, GHVS.EFFECTIVE_FROM, GHVS.EFFECTIVE_TO,")
                .append(" GHVS.ERROR_CODE, GIM.PART_REVISION, SVS.PN_ASL_STATUS\n")
                .append(" from G_HOST_VENDOR_PART_STATUS GHVS, G_ITEM_MASTER GIM, SR_VALID_STATUS SVS\n")
                .append(" where GHVS.BUSINESS_UNIT = :businessUnit and GHVS.TRANSTAT = 'R' and GHVS.HOST_MRP_TYPE = :mrpType\n")
                .append(" and (GHVS.HOST_ORGANIZATION_ASL in :hostOrganization or GHVS.HOST_ORGANIZATION_PART in :hostOrganization)\n")
                .append(" and GHVS.PART_NUMBER = GIM.PART_NUMBER and GHVS.BUSINESS_UNIT = GIM.BUSINESS_UNIT\n")
                .append(" and GHVS.SUPPLIER_STATUS = SVS.SUPPLIER_STATUS and GHVS.BUSINESS_UNIT = SVS.BUSINESS_UNIT\n")
                .append(" order by TRANS_ID");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameter("mrpType", mrpType);
        query.setParameterList("hostOrganization", hostOrganizationList);

        List<TipQaAslOut> response = new ArrayList<>();
        List<Object[]> queryResultList = query.list();

        queryResultList.stream().map((item) -> new TipQaAslOut(item)).forEachOrdered((record) -> {
            record.setHostTransDate(dateUtils.convertTimeZone(record.getHostTransDate(), EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId));
            response.add(record);
        });

        return response;
    }
}
