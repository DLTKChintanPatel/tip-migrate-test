// LINT_TAG 13AA2CF291C6FAE1DAC467EC9D3A1B4027D28425FC2549101798BF9252626373
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIdSupplierRel;
import com.tiptech.tipqadatamodel.domain.AcIdSupplierRelAudit;
import com.tiptech.tipqadatamodel.dto.LoginIdDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSupplierAccessBusinessUnitDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSupplierAccessDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSupplierAccessHistoryDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.time.Instant;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "AccessControlDAO")
@Transactional
public class AccessControlDAO extends BaseDAO {

    public List<LoginIdDTO> getLoginIdQueryResult(LoginIdQueryRequestDTO request) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT AC_IDS.AC_IDS_PK, AC_IDS.LOGINID, AC_IDS_BUM.BUSINESS_UNIT, AC_IDS.FIRSTNAME, AC_IDS.LASTNAME, AC_IDS.DFLT_BUSINESS_UNIT, AC_IDS_BUM.DEPT_NUM,")
                .append(" AC_IDS_BUM.SUPERVISOR, AC_IDS.INSP_STAMP_ID, AC_IDS_BUM.RESTRICT_CUSTOMER, G_CUSTOMER.CUSTOMER_NAME, AC_IDS.LAST_LOGGED_IN_DATE, AC_IDS.FAILED_LOGINS,")
                .append(" AC_IDS.CHG_PW_NEXT_LOGIN, AC_IDS.PART_BUYER, AC_IDS.PART_PLANNER, AC_IDS.LOGINID_ALIAS, AC_IDS.PERSONNEL_ID, AC_IDS_BUM.WORK_SHIFT")
                .append(" FROM AC_IDS, AC_IDS_BUM, G_CUSTOMER WHERE (AC_IDS.LOGINID = AC_IDS_BUM.LOGINID(+))")
                .append(" AND (AC_IDS_BUM.RESTRICT_CUSTOMER = G_CUSTOMER.CUSTOMER_NUMBER(+)) AND (AC_IDS_BUM.BUSINESS_UNIT = G_CUSTOMER.BUSINESS_UNIT(+))")
                .append(" AND (AC_IDS_BUM.ALLOW_BU_ACCESS = 'T')");

        if (!StringHelper.isNullorEmpty(request.getSecurityGroupId())) {
            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM AC_ID_SECGRP_REL WHERE (SECURITY_GROUP = :securityGroupId)");

            if (StringHelper.isNullorEmpty(request.getAccesToBusinessUnit())) {
                sql.append("))");
            } else {
                sql.append("  AND (BUSINESS_UNIT = :accesToBusinessUnit)))");
            }
        }

        if (!StringHelper.isNullorEmpty(request.getCountryCodeId())) {
            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM AC_ID_COUNTRY_CODE_REL WHERE (COUNTRY_CODE = :countryCodeId)))");
        }

        if (!StringHelper.isNullorEmpty(request.getProject())) {
            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM G_PROJECT_ID_REL WHERE (PROJECT = :project)");

            if (StringHelper.isNullorEmpty(request.getAccesToBusinessUnit())) {
                sql.append("))");
            } else {
                sql.append("  AND (BUSINESS_UNIT = :accesToBusinessUnit)))");
            }
        }

        if (!StringHelper.isNullorEmpty(request.getSupplier())) {
            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM AC_ID_SUPPLIER_REL WHERE (SUPPLIER_NUMBER = :supplier)))");
        }

        if (!StringHelper.isNullorEmpty(request.getSiteCode())) {
            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM AC_ID_SUPPLIER_REL WHERE (SITE_CODE = :siteCode)))");
        }

        if (!StringHelper.isNullorEmpty(request.getAccesToBusinessUnit())) {
            sql.append(" AND (AC_IDS_BUM.BUSINESS_UNIT = :accesToBusinessUnit)");
        }

        if (!StringHelper.isNullorEmpty(request.getDfltBusinessUnit())) {
            sql.append(" AND (AC_IDS.DFLT_BUSINESS_UNIT = :dfltBusinessUnit)");
        }

        if (!StringHelper.isNullorEmpty(request.getLoginid())) {
            sql.append(" AND (AC_IDS.LOGINID = :loginid)");
        }

        if (!StringHelper.isNullorEmpty(request.getFirstname())) {
            sql.append(" AND (UPPER (AC_IDS.FIRSTNAME) = :firstname)");
        }

        if (!StringHelper.isNullorEmpty(request.getLastname())) {
            sql.append(" AND (UPPER (AC_IDS.LASTNAME) = :lastname)");
        }

        if (request.getDepartmentNumber() != null) {
            sql.append(" AND (AC_IDS_BUM.DEPT_NUM = :departmentNumber)");
        }

        if (!StringHelper.isNullorEmpty(request.getSupervisorId())) {
            sql.append(" AND (AC_IDS_BUM.SUPERVISOR = :supervisorId)");
        }

        if (!StringHelper.isNullorEmpty(request.getRestrictAccessToCustomer())) {
            sql.append(" AND (AC_IDS_BUM.RESTRICT_CUSTOMER = :restrictAccessToCustomer)");
        }

        if (!StringHelper.isNullorEmpty(request.getInspStampId())) {
            sql.append(" AND (AC_IDS.INSP_STAMP_ID = :inspStampId)");
        }

        if (!StringHelper.isNullorEmpty(request.getEmail())) {
            sql.append(" AND (AC_IDS.EMAIL = :email)");
        }

        if (!StringHelper.isNullorEmpty(request.getLoginidAlias())) {
            sql.append(" AND (AC_IDS.LOGINID_ALIAS = :loginidAlias)");
        }

        if (request.getLastLoggedInDate() != null) {
            sql.append(" AND (AC_IDS.LAST_LOGGED_IN_DATE >= :lastLoggedInDate)");
            sql.append(" AND (AC_IDS.LAST_LOGGED_IN_DATE < :lastLoggedInDate)");
        }

        if (request.getFailedLogins() != null) {
            sql.append(" AND (AC_IDS.FAILED_LOGINS = :failedLogins)");
        }

        if (!StringHelper.isNullorEmpty(request.getPersonnelId())) {
            sql.append(" AND (AC_IDS.PERSONNEL_ID = :personnelId)");
        }

        if (!StringHelper.isNullorEmpty(request.getrStatus())) {
            sql.append(" AND (AC_IDS.R_STATUS = :rStatus)");
        }

        sql.append(" ORDER BY AC_IDS.LOGINID");


        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        if (!StringHelper.isNullorEmpty(request.getrStatus())) {
            query.setParameter("rStatus", request.getrStatus());

        }

        if (!StringHelper.isNullorEmpty(request.getSecurityGroupId())) {
            query.setParameter("securityGroupId", request.getSecurityGroupId());
        }

        if (!StringHelper.isNullorEmpty(request.getAccesToBusinessUnit())) {
            query.setParameter("accesToBusinessUnit", request.getAccesToBusinessUnit());
        }

        if (!StringHelper.isNullorEmpty(request.getCountryCodeId())) {
            query.setParameter("countryCodeId", request.getCountryCodeId());
        }

        if (!StringHelper.isNullorEmpty(request.getProject())) {
            query.setParameter("project", request.getProject());
        }

        if (!StringHelper.isNullorEmpty(request.getSupplier())) {
            query.setParameter("supplier", request.getSupplier());
        }

        if (!StringHelper.isNullorEmpty(request.getSiteCode())) {
            query.setParameter("siteCode", request.getSiteCode());
        }

        if (!StringHelper.isNullorEmpty(request.getDfltBusinessUnit())) {
            query.setParameter("dfltBusinessUnit", request.getDfltBusinessUnit());
        }

        if (!StringHelper.isNullorEmpty(request.getLoginid())) {
            query.setParameter("loginid", request.getLoginid());
        }

        if (!StringHelper.isNullorEmpty(request.getFirstname())) {
            query.setParameter("firstname", request.getFirstname().toUpperCase());
        }

        if (!StringHelper.isNullorEmpty(request.getLastname())) {
            query.setParameter("lastname", request.getLastname().toLowerCase());
        }

        if (request.getDepartmentNumber() != null) {
            query.setParameter("departmentNumber", request.getDepartmentNumber());
        }

        if (!StringHelper.isNullorEmpty(request.getSupervisorId())) {
            query.setParameter("supervisorId", request.getSupervisorId());
        }

        if (!StringHelper.isNullorEmpty(request.getRestrictAccessToCustomer())) {
            query.setParameter("restrictAccessToCustomer", request.getRestrictAccessToCustomer());
        }

        if (!StringHelper.isNullorEmpty(request.getInspStampId())) {
            query.setParameter("inspStampId", request.getInspStampId());
        }

        if (!StringHelper.isNullorEmpty(request.getEmail())) {
            query.setParameter("email", request.getEmail());
        }

        if (!StringHelper.isNullorEmpty(request.getLoginidAlias())) {
            query.setParameter("loginidAlias", request.getLoginidAlias());
        }

        if (request.getLastLoggedInDate() != null) {
            query.setParameter("lastLoggedInDate", request.getLastLoggedInDate());
        }

        if (request.getFailedLogins() != null) {
            query.setParameter("failedLogins", request.getFailedLogins());
        }

        if (!StringHelper.isNullorEmpty(request.getPersonnelId())) {
            query.setParameter("personnelId", request.getPersonnelId());
        }

        List<Object[]> queryResult = query.list();
        List<LoginIdDTO> response = new ArrayList();
        for (Object[] element : queryResult) {
            LoginIdDTO record = new LoginIdDTO(element);
            response.add(record);
        }

        return response;
    }

    public List<LoginIdSupplierAccessDTO> getLoginIdSupplierAccess(
            String loginid, String businessUnit, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT AISR.AC_ID_SUPPLIER_REL_PK, AISR.SUPPLIER_NUMBER, GV.V_NAME, ");
        sql.append(" AISR.SITE_CODE, AISR.IS_DEFAULT, AISR.WHO_MODIFIED, AISR.DATE_MODIFIED ");
        sql.append(" FROM AC_ID_SUPPLIER_REL AISR ");
        sql.append(" LEFT JOIN G_VENDOR GV ON (AISR.SUPPLIER_NUMBER = GV.V_NUMBER) ");
        sql.append(" AND (GV.BUSINESS_UNIT IN (:businessUnitList)) ");
        sql.append(" WHERE AISR.LOGINID = :loginid ");
        sql.append(" AND AISR.BUSINESS_UNIT = :businessUnit");
        sql.append(" ORDER BY AISR.SUPPLIER_NUMBER ASC ");

        Session session = sessionFactory.getCurrentSession();

        SQLQuery query = session.createSQLQuery(sql.toString());

        query.setParameter("loginid", loginid);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("businessUnitList", businessUnitList);

        List<Object[]> resultList = query.list();

        List<LoginIdSupplierAccessDTO> result = resultList
                .stream()
                .map(loginIdSupplierSingleResult -> new LoginIdSupplierAccessDTO(loginIdSupplierSingleResult))
                .collect(Collectors.toList());

        return result;

    }

    public LoginIdSupplierAccessDTO saveLoginIdSupplierAccess
            (String loginid, String businessUnit, String supplier, String whoModified, String isDefault) throws Exception {
        boolean isFirst = isFirstSupplierAccess(loginid, businessUnit);

        if (isFirst && !(isDefault == "T")) {
            throw new IllegalStateException("First supplier access must be default");
        }

        AcIdSupplierRel acIdSupplierRel = new AcIdSupplierRel();
        acIdSupplierRel.setLoginid(loginid);
        acIdSupplierRel.setSupplierNumber(supplier);
        acIdSupplierRel.setBusinessUnit(businessUnit);
        acIdSupplierRel.setIsDefault(isDefault);
        acIdSupplierRel.setDateModified(Date.from(Instant.now()));
        acIdSupplierRel.setWhoModified(whoModified);
        acIdSupplierRel.setRecordStatus("ADDED");

        AcIdSupplierRelAudit acIdSupplierRelAudit = new AcIdSupplierRelAudit(acIdSupplierRel);

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(acIdSupplierRel);
            // updateAcIdSupplierAudit(supplier, businessUnit);

            if (!isFirst && isDefault == "T") {
                clearDefaultSupplierAccess(loginid, businessUnit, session);
            }
            session.saveOrUpdate(acIdSupplierRelAudit);
            tx.commit();
            session.close();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
        } finally {
            session.close();
        }

        return new LoginIdSupplierAccessDTO();
    }

    private boolean isFirstSupplierAccess(String loginid, String businessUnit) {
        Criteria criteria = sessionFactory.getCurrentSession().createCriteria(AcIdSupplierRel.class);
        criteria.add(Restrictions.eq("loginid", loginid));
        criteria.add(Restrictions.eq("businessUnit", businessUnit));

        return criteria.list().size() == 0;
    }

    public void deleteLoginIdSupplierAccess(Long acIdSupplierRelPk, String whoModified) throws Exception {
        AcIdSupplierRel acIdSupplierRel = getAcIdSupplierRelByPk(acIdSupplierRelPk);
        AcIdSupplierRelAudit acIdSupplierRelAudit = new AcIdSupplierRelAudit(acIdSupplierRel);

        acIdSupplierRelAudit.setRecordStatus("REMOVED");
        acIdSupplierRelAudit.setWhoModified(whoModified);

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.delete(acIdSupplierRel);
            session.saveOrUpdate(acIdSupplierRelAudit);
            tx.commit();
            session.close();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
        } finally {
            session.close();
        }
    }

    private AcIdSupplierRel getAcIdSupplierRelByPk(Long acIdSupplierRelPk) {
        Criteria criteria = sessionFactory.getCurrentSession().createCriteria(AcIdSupplierRel.class);
        criteria.add(Restrictions.eq("aCIdSupplierRelPk", acIdSupplierRelPk));
        AcIdSupplierRel acIdSupplierRel = (AcIdSupplierRel) criteria.list().get(0);
        return acIdSupplierRel;
    }

    public List<LoginIdSupplierAccessHistoryDTO> getLoginIdSupplierAccessHistory
            (String loginid, String businessUnit) {
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT SRA.DATE_MODIFIED, SRA.WHO_MODIFIED, SRA.SUPPLIER_NUMBER, ");
        sql.append(" GV.V_NAME, SRA.SITE_CODE, SRA.RECORD_STATUS ");
        sql.append(" FROM AC_ID_SUPPLIER_REL_AUDIT SRA, G_VENDOR GV ");
        sql.append(" WHERE (SRA.SUPPLIER_NUMBER = GV.V_NUMBER) ");
        sql.append(" AND (SRA.BUSINESS_UNIT = GV.BUSINESS_UNIT) ");
        sql.append(" AND (SRA.BUSINESS_UNIT = :businessUnit) ");
        sql.append(" AND (SRA.LOGINID = :loginid) ");
        sql.append(" ORDER BY SRA.DATE_MODIFIED ");

        Session session = sessionFactory.getCurrentSession();

        SQLQuery query = session.createSQLQuery(sql.toString());

        query.setParameter("loginid", loginid);
        query.setParameter("businessUnit", businessUnit);

        List<Object[]> resultList = query.list();

        List<LoginIdSupplierAccessHistoryDTO> result = resultList
                .stream()
                .map(loginIdSupplierAccessHistory -> new LoginIdSupplierAccessHistoryDTO(
                        loginIdSupplierAccessHistory
                ))
                .collect(Collectors.toList());

        return result;
    }

    public List<LoginIdSupplierAccessBusinessUnitDTO> getLoginIdSupplierAccessAllBusinessUnits(String loginid) {
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT REL.BUSINESS_UNIT, BUM.ALLOW_BU_ACCESS, REL.LOGINID, ");
        sql.append(" REL.SUPPLIER_NUMBER, GV.V_NAME, REL.SITE_CODE ");
        sql.append(" FROM AC_ID_SUPPLIER_REL REL, G_VENDOR GV, AC_IDS_BUM BUM ");
        sql.append(" WHERE (REL.SUPPLIER_NUMBER = GV.V_NUMBER) ");
        sql.append(" AND (REL.LOGINID = :loginid) ");
        sql.append(" AND (REL.BUSINESS_UNIT = GV.BUSINESS_UNIT) ");
        sql.append(" AND (BUM.BUSINESS_UNIT = REL.BUSINESS_UNIT) ");
        sql.append(" AND (BUM.LOGINID = :loginid) ");

        Session session = sessionFactory.getCurrentSession();

        SQLQuery query = session.createSQLQuery(sql.toString());

        query.setParameter("loginid", loginid);

        List<Object[]> resultList = query.list();

        List<LoginIdSupplierAccessBusinessUnitDTO> result = resultList
                .stream()
                .map(businessUnitRow -> new LoginIdSupplierAccessBusinessUnitDTO(businessUnitRow))
                .collect(Collectors.toList());

        return result;
    }

    private void clearDefaultSupplierAccess(String loginid, String businessUnit, Session session) {
        StringBuilder sql = new StringBuilder();
        sql.append(" UPDATE AC_ID_SUPPLIER_REL SET IS_DEFAULT = 'F' ");
        sql.append(" WHERE LOGINID = :loginid ");
        sql.append(" AND BUSINESS_UNIT = :businessUnit ");

        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("loginid", loginid);
        query.setParameter("businessUnit", businessUnit);

        query.executeUpdate();
    }

    public void setDefaultLoginIdSupplierAccess
            (String loginid, String businessUnit, String acIdSupplierRelPk) throws Exception {
        Session session = sessionFactory.openSession();

        StringBuilder sql = new StringBuilder();
        sql.append(" UPDATE AC_ID_SUPPLIER_REL SET IS_DEFAULT = 'T' ");
        sql.append(" WHERE LOGINID = :loginid ");
        sql.append(" AND BUSINESS_UNIT = :businessUnit ");
        sql.append(" AND AC_ID_SUPPLIER_REL_PK = :acIdSupplierRelPk ");

        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("loginid", loginid);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("acIdSupplierRelPk", acIdSupplierRelPk);

        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            clearDefaultSupplierAccess(loginid, businessUnit, session);
            query.executeUpdate();
            tx.commit();
            session.close();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
        } finally {
            session.close();
        }
    }
}
