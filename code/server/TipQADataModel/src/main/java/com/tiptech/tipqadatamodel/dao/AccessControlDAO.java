// LINT_TAG 39BF51DFD0A32D6F9DB62EC3AC4C717B1CDB6C856ED51748779D2B33A3610DE0
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.LoginIdDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdExportLicenseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSecurityGroupDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSupplierAccessDTO;
import com.tiptech.tipqadatamodel.dto.SecurityGroupAllBusinessUnitsDTO;
import com.tiptech.tipqadatamodel.dto.SecurityGroupAuditTrailDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.List;
import java.util.stream.Collectors;

import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "AccessControlDAO")
@Transactional
public class AccessControlDAO extends BaseDAO{
    
    public List<LoginIdDTO> getLoginIdQueryResult(LoginIdQueryRequestDTO request) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT AC_IDS.AC_IDS_PK, AC_IDS.LOGINID, AC_IDS_BUM.BUSINESS_UNIT, AC_IDS.FIRSTNAME, AC_IDS.LASTNAME, AC_IDS.DFLT_BUSINESS_UNIT, AC_IDS_BUM.DEPT_NUM,")
                .append(" AC_IDS_BUM.SUPERVISOR, AC_IDS.INSP_STAMP_ID, AC_IDS_BUM.RESTRICT_CUSTOMER, G_CUSTOMER.CUSTOMER_NAME, AC_IDS.LAST_LOGGED_IN_DATE, AC_IDS.FAILED_LOGINS,")
                .append(" AC_IDS.CHG_PW_NEXT_LOGIN, AC_IDS.PART_BUYER, AC_IDS.PART_PLANNER, AC_IDS.LOGINID_ALIAS, AC_IDS.PERSONNEL_ID, AC_IDS_BUM.WORK_SHIFT")
                .append(" FROM AC_IDS ")
                .append(" LEFT OUTER JOIN AC_IDS_BUM ON AC_IDS.LOGINID = AC_IDS_BUM.LOGINID ")
                .append(" LEFT OUTER JOIN G_CUSTOMER ON AC_IDS_BUM.RESTRICT_CUSTOMER = G_CUSTOMER.CUSTOMER_NUMBER ")
                .append(" AND AC_IDS_BUM.BUSINESS_UNIT = G_CUSTOMER.BUSINESS_UNIT")
                .append(" WHERE ")
                .append(" (AC_IDS_BUM.ALLOW_BU_ACCESS = 'T')");
        
        if(!StringHelper.isNullorEmpty(request.getSecurityGroupId())) {
            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM AC_ID_SECGRP_REL WHERE (SECURITY_GROUP = :securityGroupId)");
            
            if(StringHelper.isNullorEmpty(request.getAccesToBusinessUnit())) {
                sql.append("))");
            } else {
                sql.append("  AND (BUSINESS_UNIT = :accesToBusinessUnit)))");
            }
        }
        
        if(!StringHelper.isNullorEmpty(request.getCountryCodeId())) {
            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM AC_ID_COUNTRY_CODE_REL WHERE (COUNTRY_CODE = :countryCodeId)))");
        }
        
        if(!StringHelper.isNullorEmpty(request.getProject())) {
            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM G_PROJECT_ID_REL WHERE (PROJECT = :project)");
            
            if(StringHelper.isNullorEmpty(request.getAccesToBusinessUnit())) {
                sql.append("))");
            } else {
                sql.append("  AND (BUSINESS_UNIT = :accesToBusinessUnit)))");
            }
        }
        
        if(!StringHelper.isNullorEmpty(request.getSupplier())) {
            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM AC_ID_SUPPLIER_REL WHERE (SUPPLIER_NUMBER = :supplier)))");
        }
        
        if(!StringHelper.isNullorEmpty(request.getSiteCode())) {
            sql.append(" AND (AC_IDS.LOGINID IN (SELECT LOGINID FROM AC_ID_SUPPLIER_REL WHERE (SITE_CODE = :siteCode)))");
        }
        
        if(!StringHelper.isNullorEmpty(request.getAccesToBusinessUnit())) {
            sql.append(" AND (AC_IDS_BUM.BUSINESS_UNIT = :accesToBusinessUnit)");
        }
        
        if(!StringHelper.isNullorEmpty(request.getDfltBusinessUnit())) {
            sql.append(" AND (AC_IDS.DFLT_BUSINESS_UNIT = :dfltBusinessUnit)");
        }
        
        if(!StringHelper.isNullorEmpty(request.getLoginid())) {
            sql.append(" AND (AC_IDS.LOGINID = :loginid)");
        }
        
        if(!StringHelper.isNullorEmpty(request.getFirstname())) {
            sql.append(" AND (UPPER (AC_IDS.FIRSTNAME) = :firstname)");
        }

        if(!StringHelper.isNullorEmpty(request.getLastname())) {
            sql.append(" AND (UPPER (AC_IDS.LASTNAME) = :lastname)");
        }

        if(request.getDepartmentNumber() != null) {
            sql.append(" AND (AC_IDS_BUM.DEPT_NUM = :departmentNumber)");
        }

        if(!StringHelper.isNullorEmpty(request.getSupervisorId())) {
            sql.append(" AND (AC_IDS_BUM.SUPERVISOR = :supervisorId)");
        }

        if(!StringHelper.isNullorEmpty(request.getRestrictAccessToCustomer())) {
            sql.append(" AND (AC_IDS_BUM.RESTRICT_CUSTOMER = :restrictAccessToCustomer)");
        }

        if(!StringHelper.isNullorEmpty(request.getInspStampId())) {
            sql.append(" AND (AC_IDS.INSP_STAMP_ID = :inspStampId)");
        }

        if(!StringHelper.isNullorEmpty(request.getEmail())) {
            sql.append(" AND (AC_IDS.EMAIL = :email)");
        }
        
        if(!StringHelper.isNullorEmpty(request.getLoginidAlias())) {
            sql.append(" AND (AC_IDS.LOGINID_ALIAS = :loginidAlias)");
        }
        
        if(request.getLastLoggedInDate() != null) {
            sql.append(" AND (AC_IDS.LAST_LOGGED_IN_DATE >= :lastLoggedInDate)");
            sql.append(" AND (AC_IDS.LAST_LOGGED_IN_DATE < :lastLoggedInDate)");
        }
        
        if(request.getFailedLogins() != null) {
            sql.append(" AND (AC_IDS.FAILED_LOGINS = :failedLogins)");
        }

        if(!StringHelper.isNullorEmpty(request.getPersonnelId())) {
            sql.append(" AND (AC_IDS.PERSONNEL_ID = :personnelId)");
        }
        
        if(!StringHelper.isNullorEmpty(request.getrStatus())) {
            sql.append(" AND (AC_IDS.R_STATUS = :rStatus)");
        }
        
        //sql.append(" ORDER BY AC_IDS.LOGINID");
        
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        
        if(!StringHelper.isNullorEmpty(request.getrStatus())) {
            query.setParameter("rStatus", request.getrStatus());

        }
        
        if(!StringHelper.isNullorEmpty(request.getSecurityGroupId())) {
            query.setParameter("securityGroupId", request.getSecurityGroupId());
        }
        
        if(!StringHelper.isNullorEmpty(request.getAccesToBusinessUnit())) {
            query.setParameter("accesToBusinessUnit", request.getAccesToBusinessUnit());
        }
        
        if(!StringHelper.isNullorEmpty(request.getCountryCodeId())) {
            query.setParameter("countryCodeId", request.getCountryCodeId());
        }
        
        if(!StringHelper.isNullorEmpty(request.getProject())) {
            query.setParameter("project", request.getProject());
        }
        
        if(!StringHelper.isNullorEmpty(request.getSupplier())) {
            query.setParameter("supplier", request.getSupplier());
        }
        
        if(!StringHelper.isNullorEmpty(request.getSiteCode())) {
            query.setParameter("siteCode", request.getSiteCode());
        }
        
        if(!StringHelper.isNullorEmpty(request.getDfltBusinessUnit())) {
            query.setParameter("dfltBusinessUnit", request.getDfltBusinessUnit());
        }
        
        if(!StringHelper.isNullorEmpty(request.getLoginid())) {
            query.setParameter("loginid", request.getLoginid());
        }
        
        if(!StringHelper.isNullorEmpty(request.getFirstname())) {
            query.setParameter("firstname", request.getFirstname().toUpperCase());
        }
        
        if(!StringHelper.isNullorEmpty(request.getLastname())) {
            query.setParameter("lastname", request.getLastname().toLowerCase());
        }
        
        if(request.getDepartmentNumber() != null) {
            query.setParameter("departmentNumber", request.getDepartmentNumber());
        }
        
        if(!StringHelper.isNullorEmpty(request.getSupervisorId())) {
            query.setParameter("supervisorId", request.getSupervisorId());
        }
        
        if(!StringHelper.isNullorEmpty(request.getRestrictAccessToCustomer())) {
            query.setParameter("restrictAccessToCustomer", request.getRestrictAccessToCustomer());
        }
        
        if(!StringHelper.isNullorEmpty(request.getInspStampId())) {
            query.setParameter("inspStampId", request.getInspStampId());
        }
        
        if(!StringHelper.isNullorEmpty(request.getEmail())) {
            query.setParameter("email", request.getEmail());
        }
        
        if(!StringHelper.isNullorEmpty(request.getLoginidAlias())) {
            query.setParameter("loginidAlias", request.getLoginidAlias());
        }
        
        if(request.getLastLoggedInDate() != null) {
            query.setParameter("lastLoggedInDate", request.getLastLoggedInDate());
        }
        
        if(request.getFailedLogins()!= null) {
            query.setParameter("failedLogins", request.getFailedLogins());
        }
        
        if(!StringHelper.isNullorEmpty(request.getPersonnelId())) {
            query.setParameter("personnelId", request.getPersonnelId());
        }
        
        List<Object[]> queryResult = query.list();
        List<LoginIdDTO> response = new ArrayList();
        for(Object[] element: queryResult) {
            LoginIdDTO record = new LoginIdDTO(element);
            response.add(record);
        }
        
        return response;
    }

    public List<LoginIdSupplierAccessDTO> getLoginIdSupplierAccess(String loginid, String businessUnit) {
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT AISR.SUPPLIER_NUMBER, GV.V_NAME, AISR.IS_DEFAULT, AISR.WHO_MODIFIED, AISR.DATE_MODIFIED ");
        sql.append(" FROM AC_ID_SUPPLIER_REL AISR ");
        sql.append(" LEFT JOIN G_VENDOR GV ON (AISR.SUPPLIER_NUMBER = GV.V_NUMBER) ");
        sql.append(" AND (GV.BUSINESS_UNIT IN ('ORA','MBU')) ");
        sql.append(" WHERE AISR.LOGINID = :loginid ");
        sql.append(" AND AISR.BUSINESS_UNIT = :businessUnit");
        sql.append(" ORDER BY AISR.SUPPLIER_NUMBER ASC ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        query.setParameter("loginid", loginid);
        query.setParameter("businessUnit", businessUnit);

        List<Object[]> resultList = query.list();

        List<LoginIdSupplierAccessDTO> result = resultList
                .stream()
                .map(loginIdSupplierSingleResult -> new LoginIdSupplierAccessDTO(loginIdSupplierSingleResult))
                .collect(Collectors.toList());

        return result;

    }

    public LoginIdSupplierAccessDTO saveLoginIdSupplierAccess(
            String loginid, String supplier, String supplierName, String isDefault) {
        return new LoginIdSupplierAccessDTO();
    }

    public LoginIdSupplierAccessDTO updateLoginIdSupplierAccess(
            String acIdSupplierRelPk, String loginId, String supplier, String supplierName, String isDefault) {
        return new LoginIdSupplierAccessDTO();
    }
    
    public List<SecurityGroupAllBusinessUnitsDTO> getLoginIdSecurityGroupListAllBusinessUnitsData(String loginid){
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT REL.BUSINESS_UNIT, BUM.ALLOW_BU_ACCESS, REL.SECURITY_GROUP, AC.SECURITY_DESC ");
        sql.append(" FROM AC_ID_SECGRP_REL REL, AC_SECURITY_GROUP AC, AC_IDS_BUM BUM ");
        sql.append(" WHERE REL.SECURITY_GROUP = AC.SECURITY_GROUP ");
        sql.append(" AND REL.LOGINID = :LOGINID ");
        sql.append(" AND REL.BUSINESS_UNIT = AC.BUSINESS_UNIT ");
        sql.append(" AND BUM.BUSINESS_UNIT = REL.BUSINESS_UNIT ");
        sql.append(" AND BUM.LOGINID = :LOGINID ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        query.setParameter("LOGINID", loginid);
        List<SecurityGroupAllBusinessUnitsDTO> allBusinessUnits = new ArrayList<SecurityGroupAllBusinessUnitsDTO>();
        
        List<Object[]> resultList = query.list();
        for(Object[] element: resultList) {
            SecurityGroupAllBusinessUnitsDTO record = new SecurityGroupAllBusinessUnitsDTO(element);
            allBusinessUnits.add(record);
        }
        return allBusinessUnits;
    }
    
    public List<SecurityGroupAuditTrailDTO> getLoginIdSecurityGroupListAuditTrailData(String loginid, String businessUnit){
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT a.WHO_MODIFIED, a.DATE_MODIFIED, a.SECURITY_GROUP, s.SECURITY_DESC, a.ALLOW_MAINTAIN_PUBLIC_GRIDS, a.RECORD_STATUS ");
        sql.append(" FROM AC_ID_SECGRP_REL_AUDIT a, AC_SECURITY_GROUP s ");
        sql.append(" WHERE a.SECURITY_GROUP = s.SECURITY_GROUP ");
        sql.append(" AND a.BUSINESS_UNIT = s.BUSINESS_UNIT ");
        sql.append(" AND a.BUSINESS_UNIT = :BUSINESS_UNIT ");
        sql.append(" AND a.LOGINID = :LOGINID ");
        sql.append(" ORDER BY a.DATE_MODIFIED ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        query.setParameter("LOGINID", loginid);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        
        List<SecurityGroupAuditTrailDTO> auditTrail = new ArrayList<SecurityGroupAuditTrailDTO>();
        
        List<Object[]> resultList = query.list();
        for(Object[] element: resultList) {
            SecurityGroupAuditTrailDTO record = new SecurityGroupAuditTrailDTO(element);
            auditTrail.add(record);
        }
        return auditTrail;
    }
    
    public List<LoginIdSecurityGroupDTO> getLoginIdSecurityGroupListData(String loginid, String businessUnit){
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT a.WHO_MODIFIED, a.DATE_MODIFIED, a.SECURITY_GROUP, s.SECURITY_DESC, a.ALLOW_MAINTAIN_PUBLIC_GRIDS ");
        sql.append(" FROM AC_ID_SECGRP_REL a, AC_SECURITY_GROUP s ");
        sql.append(" WHERE a.SECURITY_GROUP = s.SECURITY_GROUP ");
        sql.append(" AND a.BUSINESS_UNIT = s.BUSINESS_UNIT ");
        sql.append(" AND a.BUSINESS_UNIT = :BUSINESS_UNIT ");
        sql.append(" AND a.LOGINID = :LOGINID ");
        sql.append(" ORDER BY a.DATE_MODIFIED ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        query.setParameter("LOGINID", loginid);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        
        List<LoginIdSecurityGroupDTO> securityGroupList = new ArrayList<LoginIdSecurityGroupDTO>();
        
        List<Object[]> resultList = query.list();
        for(Object[] element: resultList) {
            LoginIdSecurityGroupDTO record = new LoginIdSecurityGroupDTO(element);
            securityGroupList.add(record);
        }
        return securityGroupList;
    }

    public List<LoginIdExportLicenseDTO> getLoginIdExportLicenseList(String loginid, String businessUnit, String masterBusinessUnit) {
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT EXPORT_LICENSE, EXPORT_LICENSE_DESC, BUSINESS_UNIT ");
        sql.append(" FROM AC_EXPORT_LICENSE ");
        sql.append(" WHERE LOGINID = :loginid ");
        sql.append(" AND BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit) ");
        sql.append(" AND R_STATUS = :rstatus ");
        sql.append(" (EXPORT_DATE_VALID IS NULL OR EXPORT_DATE_VALID >= :datevalid) ");
        sql.append(" AND (ELSN IN (SELECT ELSN FROM AC_EXPORT_LICENSE_DETAIL " );
        sql.append(" WHERE ((LOGINID = :loginid) OR (COUNTRY_CODE IN (SELECT " );
        sql.append(" COUNTRY_CODE FROM AC_ID_COUNTRY_CODE_REL WHERE LOGINID = :loginid))) ");
        sql.append(" AND BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit)))");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        query.setParameter("loginid", loginid);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterbusinessUnit", masterBusinessUnit);        
        query.setParameter("rstatus", "A");
        
        Calendar calendar = Calendar.getInstance(); // this would default to now
        query.setParameter("datevalid", calendar.getTime());

        List<Object[]> resultList = query.list();

        List<LoginIdExportLicenseDTO> result = resultList
                .stream()
                .map(loginIdExportLicenseSingleResult -> new LoginIdExportLicenseDTO(loginIdExportLicenseSingleResult))
                .collect(Collectors.toList());

        return result;

    }

}
