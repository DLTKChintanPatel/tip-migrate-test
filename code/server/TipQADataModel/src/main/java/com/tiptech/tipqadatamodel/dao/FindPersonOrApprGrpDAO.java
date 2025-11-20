// LINT_TAG DF041F6757BA5EE97055F4DBF335DA2BFBA601A5BBCA4B95D2906B683762BF87
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.ApprovalGroupToLoginDTO;
import com.tiptech.tipqadatamodel.dto.FindApprGrpResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindAssigneeRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindPersonResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Repository(value = "FindPersonOrApprGrpDAO")
@Transactional
public class FindPersonOrApprGrpDAO extends BaseDAO{
    
    final static org.apache.logging.log4j.Logger logger = LogManager.getLogger(FindPersonOrApprGrpDAO.class);

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    public List<FindPersonResponseDTO> getPersons(String businessUnit, String loginId, String firstName, String lastName, String department, String email, String approvalGroup, boolean includeInactive) throws Exception{
        if (businessUnit == null){
            return null;//Malformed input.
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT DISTINCT AC.LOGINID, AC.FIRSTNAME, AC.LASTNAME, AC.PHONE, AC.EMAIL, AB.DEPT_NUM \n");
        sql.append("FROM AC_IDS AC, AC_IDS_BUM AB LEFT JOIN G_DEPARTMENTS GD \n");
        sql.append("ON (AB.DEPT_NUM = GD.DEPT_NUMBER) \n");
        sql.append("AND (AB.BUSINESS_UNIT = GD.BUSINESS_UNIT) \n");
        sql.append("WHERE (AB.LOGINID = AC.LOGINID) \n");
        sql.append("AND (AC.LOGINID IS NOT NULL) \n");
        sql.append("AND (AB.ALLOW_BU_ACCESS='T') \n");
        if (!includeInactive) {
            sql.append("AND (AC.R_STATUS='A') \n");
        }
        sql.append("AND (AB.BUSINESS_UNIT = :businessUnit) \n");
        if (loginId != null){
            if (loginId.contains("%")) {
                sql.append("AND (AC.LOGINID like :loginId) \n");
            } else {
                sql.append("AND (AC.LOGINID = :loginId) \n");
            }
        }
        if (department != null){
            if (department.contains("%")) {
                sql.append("AND (AB.DEPT_NUM like :department) \n");
            } else {
                sql.append("AND (AB.DEPT_NUM = :department) \n");
            }
        }
        if (firstName != null){
            if (firstName.contains("%")) {
                sql.append("AND (UPPER(AC.FIRSTNAME) like UPPER(:firstName)) \n");
            } else {
                sql.append("AND (UPPER(AC.FIRSTNAME) = UPPER(:firstName)) \n");
            }
        }
        if (lastName != null){
            if (lastName.contains("%")) {
                sql.append("AND (UPPER(AC.LASTNAME) like UPPER(:lastName)) \n");
            } else {
                sql.append("AND (UPPER(AC.LASTNAME) = UPPER(:lastName)) \n");
            }
        }
        if (email != null){
             if (email.contains("%")) {
                sql.append("AND (UPPER(AC.EMAIL) like UPPER(:email)) \n");
            } else {
                sql.append("AND (UPPER(AC.EMAIL) = UPPER(:email)) \n");
            }
        }
        if (approvalGroup != null){
            if (!includeInactive) {
                sql.append("AND AC.LOGINID IN (SELECT DISTINCT LOGINID FROM AC_ID_SECGRP_REL WHERE (BUSINESS_UNIT = :businessUnit) AND LOGINID IN (SELECT LOGINID FROM AC_IDS WHERE R_STATUS = 'A' AND SECURITY_GROUP IN (SELECT SECURITY_GROUP FROM G_SEC_TO_APPR_GRP WHERE APPROVAL_GROUP = :approvalGroup AND BUSINESS_UNIT = :businessUnit)))");
            } else {
                sql.append("AND AC.LOGINID IN (SELECT DISTINCT LOGINID FROM AC_ID_SECGRP_REL WHERE (BUSINESS_UNIT = :businessUnit) AND LOGINID IN (SELECT LOGINID FROM AC_IDS WHERE SECURITY_GROUP IN (SELECT SECURITY_GROUP FROM G_SEC_TO_APPR_GRP WHERE APPROVAL_GROUP = :approvalGroup AND BUSINESS_UNIT = :businessUnit)))");
            }
        }
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
        if (loginId != null){
            query.setParameter("loginId", loginId);
        }
        if (department != null){
            query.setParameter("department", department);
        }
        if (firstName != null){
            query.setParameter("firstName", firstName);
        }
        if (lastName != null){
            query.setParameter("lastName", lastName);
        }
        if (email != null){
            query.setParameter("email", email);
        }
        if (approvalGroup != null){
            query.setParameter("approvalGroup", approvalGroup);
        }
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        List<FindPersonResponseDTO> response = new ArrayList();
        //Convert query response to return type:
        for (Object[] queryResponse : queryResponseList) {
            response.add(new FindPersonResponseDTO(queryResponse));
        }
        return response;
    }

    public List<FindApprGrpResponseDTO> getApprovals(String moduleType, List<String> businessUnits, String approvalGroup, String description) throws Exception{
        if (businessUnits == null){
            return null;//Malformed input.
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        if ("AM".equals(moduleType) || "CA".equals(moduleType) || "CH".equals(moduleType) || "DM".equals(moduleType) || "NC".equals(moduleType) || "SPR".equals(moduleType) || "TM".equals(moduleType)){
            sql.append("SELECT G_APPR_GROUPS.APPROVAL_GROUP, G_APPR_GROUPS.GROUP_NAME, G_APPR_GROUPS_TO_LOGIN_REL.LOGINID, G_APPR_GROUPS.BUSINESS_UNIT,  G_APPR_GROUPS.FORCE_LOGINID_USE \n");
            sql.append("FROM G_APPR_GROUPS LEFT JOIN G_APPR_GROUPS_TO_LOGIN_REL ON (G_APPR_GROUPS.APPROVAL_GROUP = G_APPR_GROUPS_TO_LOGIN_REL.APPROVAL_GROUP) \n");
            sql.append("AND (G_APPR_GROUPS.BUSINESS_UNIT = G_APPR_GROUPS_TO_LOGIN_REL.BUSINESS_UNIT) \n");
            sql.append("AND (G_APPR_GROUPS_TO_LOGIN_REL.USE_AS_ESCALATION = 'T') \n");
            sql.append("AND (G_APPR_GROUPS_TO_LOGIN_REL.APPLIES_TO_MODULE = :moduleType) \n");
            sql.append("WHERE (G_APPR_GROUPS.BUSINESS_UNIT in :businessUnits) \n");
        } else {
            sql.append("SELECT APPROVAL_GROUP, GROUP_NAME, '' as LOGINID, BUSINESS_UNIT, FORCE_LOGINID_USE \n");
            sql.append("FROM G_APPR_GROUPS \n");
            sql.append("WHERE BUSINESS_UNIT in :businessUnits \n");
        }
        if (approvalGroup != null){
            if (approvalGroup.contains("%")) {
                sql.append("AND (G_APPR_GROUPS.APPROVAL_GROUP like :approvalGroup) \n");
            } else {
                sql.append("AND (G_APPR_GROUPS.APPROVAL_GROUP = :approvalGroup) \n");
            }
        }
        if (description != null){
            if (description.contains("%")) {
                sql.append("AND (UPPER(G_APPR_GROUPS.GROUP_NAME) like UPPER(:description)) \n");
            } else {
                sql.append("AND (UPPER(G_APPR_GROUPS.GROUP_NAME) = UPPER(:description)) \n");
            }
        }
        sql.append("ORDER BY G_APPR_GROUPS.APPROVAL_GROUP \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Add parameters in:
        query.setParameterList("businessUnits", businessUnits);

        if ("AM".equals(moduleType) || "CA".equals(moduleType) || "CH".equals(moduleType) || "DM".equals(moduleType) || "NC".equals(moduleType) || "SPR".equals(moduleType) || "TM".equals(moduleType)){
            query.setParameter("moduleType", moduleType);
        }
        if (approvalGroup != null){
            query.setParameter("approvalGroup", approvalGroup);
        }
        if (description != null){
            query.setParameter("description", description);
        }
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        List<FindApprGrpResponseDTO> response = new ArrayList();
        //Convert query response to return type:
        for (Object[] queryResponse : queryResponseList) {
            response.add(new FindApprGrpResponseDTO(queryResponse));
        }
        return response;
    }

    public List<ApprovalGroupToLoginDTO> getApprovalGroupToLogins(Session session, String approvalGroup, String module, String businessUnit, Boolean receiveEmail, Boolean useAsPrimary) {
        return getApprovalGroupToLogins(session, approvalGroup, module, businessUnit, receiveEmail, useAsPrimary, false);
    }

    public List<ApprovalGroupToLoginDTO> getApprovalGroupToLogins(Session session, String approvalGroup, String module, String businessUnit, Boolean receiveEmail, Boolean useAsPrimary, boolean appliesToApprovals) {
        List<String> businessUnitList = businessUnitDAO.getBusinessUnitList(businessUnit);
        return getApprovalGroupToLogins(session, approvalGroup, module, businessUnitList, receiveEmail, useAsPrimary, appliesToApprovals);
    }
    
    public List<ApprovalGroupToLoginDTO> getApprovalGroupToLogins(Session session, String approvalGroup, String module, List<String> businessUnitList, Boolean receiveEmail, Boolean useAsPrimary, boolean appliesToApprovals) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT G_APPR_GROUPS_TO_LOGIN_REL.APPROVAL_GROUP, ");
        sql.append(" G_APPR_GROUPS_TO_LOGIN_REL.LOGINID, AC_IDS.FIRSTNAME, AC_IDS.LASTNAME, ");
        sql.append(" G_APPR_GROUPS_TO_LOGIN_REL.USE_AS_PRIMARY, AC_IDS.EMAIL ");
        sql.append(" FROM G_APPR_GROUPS_TO_LOGIN_REL ");
        sql.append(" INNER JOIN AC_IDS ON AC_IDS.LOGINID = G_APPR_GROUPS_TO_LOGIN_REL.LOGINID");
        sql.append(" WHERE (G_APPR_GROUPS_TO_LOGIN_REL.APPROVAL_GROUP = :APPROVAL_GROUP) ");
        sql.append(" AND (G_APPR_GROUPS_TO_LOGIN_REL.APPLIES_TO_MODULE = :APPLIES_TO_MODULE) ");
        sql.append(" AND (G_APPR_GROUPS_TO_LOGIN_REL.BUSINESS_UNIT IN (:BUSINESS_UNIT_LIST)) ");

        if (receiveEmail && !isNullorEmpty(module) && !"APQ".equals(module) && !"FME".equals(module)) {
            sql.append(" AND (AC_IDS.RECEIVE_").append(module).append("_EMAIL = 'T') ");
        }

        if (useAsPrimary) {
            sql.append(" AND (G_APPR_GROUPS_TO_LOGIN_REL.USE_AS_PRIMARY = 'T')");
        }
        if (appliesToApprovals) {
            sql.append(" AND (G_APPR_GROUPS_TO_LOGIN_REL.APPLIES_TO_APPROVALS = 'T')");
        }
        if(session == null){
             session = sessionFactory.getCurrentSession();
        }
       
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("APPROVAL_GROUP", approvalGroup);
        query.setParameter("APPLIES_TO_MODULE", module);
        query.setParameter("BUSINESS_UNIT_LIST", businessUnitList);

        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        List<ApprovalGroupToLoginDTO> response = new ArrayList();
        //Convert query response to return type:
        for (Object[] queryResponse : queryResponseList) {
            response.add(new ApprovalGroupToLoginDTO(queryResponse));
        }
        return response;
    }

    public StringBuilder findAssigneeSelect(){
        StringBuilder sql = new StringBuilder(2048);
        sql.append("  SELECT DISTINCT ab.Dept_num,\n" +
                "                  gd.Dept_Code,\n" +
                "                  gd.Dept_Name,\n" +
                "                  ac.loginid,\n" +
                "                  ac.firstname,\n" +
                "                  ac.lastname,\n" +
                "                  ac.phone,\n" +
                "                  ac.email,\n" +
                "                  ab.business_unit\n" +
                "    FROM AC_IDS AC LEFT JOIN AC_IDS_BUM AB ON AB.LOGINID = AC.LOGINID LEFT JOIN G_DEPARTMENTS GD ON GD.DEPT_NUMBER = AB.DEPT_NUM AND  GD.BUSINESS_UNIT= AB.BUSINESS_UNIT\n");
        return sql;
    }

    public List<Object[]> findAssigneeByPerson(FindAssigneeRequestDTO req){
        StringBuilder sql = new StringBuilder(200);
        sql.append(findAssigneeSelect());
        if(req.getIncludeInternalContact()) {
            sql.append(" LEFT JOIN G_VENDOR_SITES VS ON ((AC.LOGINID = VS.DEFAULT_INTERNAL_CONTACT1 OR AC.LOGINID = VS.DEFAULT_INTERNAL_CONTACT2)");
            sql.append(" AND AB.BUSINESS_UNIT = VS.BUSINESS_UNIT ) ");
        }
        if(!isNullorEmpty(req.getSupplier()) || (!isNull(req.getSupplierSiteCodeMap()) && req.getSupplierSiteCodeMap().keySet().size() > 0)) {
            sql.append(" LEFT JOIN AC_ID_SUPPLIER_REL SUP on (AC.LOGINID = SUP.LOGINID AND AB.BUSINESS_UNIT = SUP.BUSINESS_UNIT) ");
        }
        sql.append(
            "   WHERE (AB.LOGINID = AC.LOGINID) \n" +
            "         AND (AC.LOGINID IS NOT NULL)\n");
        boolean siteCodeUsed = false;
        if(req.getIncludeInternalContact() && !isNullorEmpty(req.getSupplier())) {
            if (req.isActivateSupplierBySiteCode()) {
                if (!isNullorEmpty(req.getSiteCode())) {
                    sql.append(" AND ((SUP.SITE_CODE = :siteCode and SUP.SUPPLIER_NUMBER = :supplierNumber) OR (VS.SITE_CODE = :siteCode and VS.V_NUMBER = :supplierNumber) ) ");
                    siteCodeUsed = true;
                } else {
                    sql.append(" AND ( SUP.SUPPLIER_NUMBER = :supplierNumber OR VS.V_NUMBER = :supplierNumber ) ");
                }
            } else {
                sql.append(" AND ( SUP.SUPPLIER_NUMBER = :supplierNumber OR (VS.V_NUMBER = :supplierNumber and VS.USE_FOR_REPORTS = 'T')) ");
            }
        } else if(!isNullorEmpty(req.getSupplier())) {
            if(!isNullorEmpty(req.getSiteCode())) {
                sql.append(" AND ( SUP.SITE_CODE = :siteCode and SUP.SUPPLIER_NUMBER = :supplierNumber) ");
                siteCodeUsed = true;
            } else {
                sql.append(" AND ( SUP.SUPPLIER_NUMBER = :supplierNumber ) ");
            }
        } else if(!isNull(req.getSupplierSiteCodeMap()) && req.getSupplierSiteCodeMap().keySet().size() > 0) {
            sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "SUP",
                    "SUPPLIER_NUMBER", "SITE_CODE", req.isActivateSupplierBySiteCode()));
        }
        if(!isNullorEmpty(req.getLoginId())){
            if(req.getLoginId().contains("%")){
                sql.append(" AND (AC.LOGINID like :loginid) \n" );
            }
            else{
                sql.append(" AND (AC.LOGINID = :loginid) \n" );
            }
        }

        if(!isNullorEmpty(req.getDepartmentNumber())){
            if(req.getDepartmentNumber().contains("%")){
                sql.append(" AND (AB.DEPT_NUM like :dept) \n"  );
            }
            else{
                sql.append(" AND (AB.DEPT_NUM = :dept) \n" );
            }
        }

        if(!isNullorEmpty(req.getFirstName())){
            if(req.getFirstName().contains("%")){
                sql.append(" AND ( UPPER(AC.FIRSTNAME) like UPPER(:firstName)) \n");
            }
            else{
                sql.append(" AND ( UPPER(AC.FIRSTNAME) = UPPER(:firstName)) \n" );
            }
        }

        if(!isNullorEmpty(req.getLastName())){
            if(req.getLastName().contains("%")){
                sql.append(" AND ( UPPER(AC.LASTNAME) like UPPER(:lastName))\n" );
            }
            else{
                sql.append(" AND ( UPPER(AC.LASTNAME) = UPPER(:lastName))\n"  );
            }
        }

        if(!isNullorEmpty(req.getEmail())){
            if(req.getEmail().contains("%")){
                sql.append(" AND ( UPPER(AC.EMAIL) like UPPER(:email)) \n" );
            }
            else{
                sql.append(" AND ( UPPER(AC.EMAIL) = UPPER(:email)) \n"  );
            }
        }


            sql.append(" AND (AB.BUSINESS_UNIT = :businessUnit)\n " +
                " AND AB.ALLOW_BU_ACCESS = 'T'\n ");
        if (!req.getIncludeInactive()) {
            sql.append(" AND AC.R_STATUS = 'A'\n ");
        }
        sql.append(" ORDER BY ab.dept_num, ac.loginid  ");


        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", req.getBusinessUnit());
        if(!isNullorEmpty(req.getSupplier()) || req.getIncludeInternalContact()) {
            query.setParameter("supplierNumber", req.getSupplier());
            if(!isNullorEmpty(req.getSiteCode()) && siteCodeUsed) {
                query.setParameter("siteCode", req.getSiteCode());
            }
        }
        if(!isNullorEmpty(req.getLoginId())){
            query.setParameter("loginid", req.getLoginId());
        }
        if(!isNullorEmpty(req.getDepartmentNumber())){
            query.setParameter("dept", req.getDepartmentNumber());
        }
        if(!isNullorEmpty(req.getFirstName())){
            query.setParameter("firstName", req.getFirstName());
        }
        if(!isNullorEmpty(req.getLastName())){
            query.setParameter("lastName", req.getLastName());
        }
        if(!isNullorEmpty(req.getEmail())){
            query.setParameter("email", req.getEmail());
        }

        List<Object[]> queryResponseList = query.list();
        return queryResponseList;
    }

    public List<Object[]> findAssigneeBySupplier(FindAssigneeRequestDTO req){
        StringBuilder sql = new StringBuilder(200);
        sql.append(findAssigneeSelect());
        sql.append(" LEFT JOIN AC_ID_SUPPLIER_REL SUP on (AC.LOGINID = SUP.LOGINID AND AB.BUSINESS_UNIT = SUP.BUSINESS_UNIT) ");
        sql.append(
                "   WHERE (AB.LOGINID = AC.LOGINID) \n" +
                        "         AND (AC.LOGINID IS NOT NULL)\n");
        boolean isSupplierParamRequired  = false;
        boolean isSiteCodeParamRequired = false;
        if (!isNull(req.getSupplierSiteCodeMap()) && !req.getSupplierSiteCodeMap().keySet().isEmpty()) {
            sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "SUP",
                    "SUPPLIER_NUMBER", "SITE_CODE", req.isActivateSupplierBySiteCode()));
        } else if (!isNullorEmpty(req.getSiteCode()) && !isNullorEmpty(req.getSupplier())) {
            sql.append(" AND ( SUP.SITE_CODE = :siteCode and SUP.SUPPLIER_NUMBER = :supplierNumber) ");
            isSupplierParamRequired  = true;
            isSiteCodeParamRequired = true;
        } else if (!isNullorEmpty(req.getSupplier())) {
            sql.append(" AND ( SUP.SUPPLIER_NUMBER = :supplierNumber ) ");
            isSupplierParamRequired  = true;
        }


        sql.append(" AND (AB.BUSINESS_UNIT = :businessUnit)\n " +
                " AND AB.ALLOW_BU_ACCESS = 'T'\n ");
        if (!req.getIncludeInactive()) {
            sql.append(" AND AC.R_STATUS = 'A'\n ");
        }
        sql.append(" ORDER BY ac.loginid  ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", req.getBusinessUnit());
        if (isSupplierParamRequired) {
            query.setParameter("supplierNumber", req.getSupplier());
            if (isSiteCodeParamRequired) {
                query.setParameter("siteCode", req.getSiteCode());
            }
        }
        List<Object[]> queryResponseList = query.list();
        return queryResponseList;
    }

    public List<Object[]> findAssigneeByCustomerContact(FindAssigneeRequestDTO req){
        StringBuilder sql = new StringBuilder(200);
        sql.append(findAssigneeSelect());
        sql.append(
                "   WHERE (AB.LOGINID = AC.LOGINID) \n" +
                        "         AND (AC.LOGINID IS NOT NULL)\n");
        if(!isNullorEmpty(req.getLoginId())){
            sql.append(" AND (AC.LOGINID = :loginid) \n" );
        }
        sql.append(" AND (AB.BUSINESS_UNIT = :businessUnit)\n " +
                " AND AB.ALLOW_BU_ACCESS = 'T'\n ");
        if (!req.getIncludeInactive()) {
            sql.append(" AND AC.R_STATUS = 'A'\n ");
        }
        sql.append(" ORDER BY ab.dept_num, ac.loginid  ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", req.getBusinessUnit());
        if(!isNullorEmpty(req.getLoginId())){
            query.setParameter("loginid", req.getLoginId());
        }
        List<Object[]> queryResponseList = query.list();
        return queryResponseList;
    }

    public List<Object[]> findAssigneeByApprGroup(FindAssigneeRequestDTO req, List<String> businessUnitList){
        StringBuilder sql = new StringBuilder(200);
        sql.append("   SELECT DISTINCT G_APPR_GROUPS.APPROVAL_GROUP,\n" +
            " G_APPR_GROUPS.GROUP_NAME,\n" +
            " G_APPR_GROUPS.FORCE_LOGINID_USE,\n" +
            " G_APPR_GROUPS.BUSINESS_UNIT,\n" +
            " G_APPR_GROUPS_TO_LOGIN_REL.LOGINID\n" +
            "    FROM G_APPR_GROUPS\n" +
            "         LEFT JOIN G_APPR_GROUPS_TO_LOGIN_REL\n " +
            "             ON  (G_APPR_GROUPS.APPROVAL_GROUP =\n " +
            "                 G_APPR_GROUPS_TO_LOGIN_REL.APPROVAL_GROUP)\n " +
            "                AND (G_APPR_GROUPS.BUSINESS_UNIT =\n " +
            "                 G_APPR_GROUPS_TO_LOGIN_REL.BUSINESS_UNIT)\n " +
            " AND (G_APPR_GROUPS_TO_LOGIN_REL.USE_AS_ESCALATION = 'T')\n " +
            " AND (G_APPR_GROUPS_TO_LOGIN_REL.APPLIES_TO_MODULE = 'NC')\n " +
            " LEFT JOIN G_APPR_GRP_SUPP_REL SUP\n " +
            "             ON  (G_APPR_GROUPS.APPROVAL_GROUP =\n " +
            "                 SUP.APPROVAL_GROUP)\n " +
            "                AND (G_APPR_GROUPS.BUSINESS_UNIT =\n " +
            "                 SUP.BUSINESS_UNIT)\n " +
            "WHERE  1=1\n ");
        if (!req.getIncludeInactive()) {
            sql.append("AND (G_APPR_GROUPS.R_STATUS = 'A')\n ");
        }

        if(!isNullorEmpty(req.getApprGrp())){
            if(req.getApprGrp().contains("%")){
                sql.append("   AND (G_APPR_GROUPS.APPROVAL_GROUP like :apprGrp)\n ");
            }
            else{
                sql.append("   AND (G_APPR_GROUPS.APPROVAL_GROUP = :apprGrp)\n ");
            }
        }

        if(!isNullorEmpty(req.getDescription())){
            if(req.getDescription().contains("%")){
                sql.append(" AND ( (G_APPR_GROUPS.GROUP_NAME) like :description)\n " );
            }
            else{
                sql.append(" AND ( (G_APPR_GROUPS.GROUP_NAME) = :description)\n " );
            }
        }

        if(!isNullorEmpty(req.getSupplier())){
            sql.append(" AND ( (SUP.SUPPLIER_NUMBER) = :supplier)\n " );
            if(!isNullorEmpty(req.getSiteCode())){
                sql.append(" AND ( (SUP.SITE_CODE) = :siteCode)\n " );
            }
        }

         sql.append("   AND (G_APPR_GROUPS.BUSINESS_UNIT IN (:businessUnitList))\n " +
            " ORDER BY G_APPR_GROUPS.APPROVAL_GROUP");


        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("businessUnitList", businessUnitList);
        if(!isNullorEmpty(req.getApprGrp())){
            query.setParameter("apprGrp", req.getApprGrp());
        }

        if(!isNullorEmpty(req.getDescription())){
            query.setParameter("description", req.getDescription());
        }

        if(!isNullorEmpty(req.getSupplier())){
            query.setParameter("supplier", req.getSupplier());
            if(!isNullorEmpty(req.getSiteCode())){
                query.setParameter("siteCode", req.getSiteCode());
            }
        }

        List<Object[]> queryResponseList = query.list();

        return queryResponseList;

    }

    public List<Object[]> findAssigneeByEndUserPartOrModelNum(FindAssigneeRequestDTO req){
        StringBuilder sql = new StringBuilder(200);
        sql.append("    SELECT G_MODEL_TO_LOGINID_REL.MODEL_NUMBER, G_MODEL_TO_LOGINID_REL.LOGINID, G_MODEL_TO_LOGINID_REL.EMAIL_RECIPIENT ,\n" +
                "         AC_IDS.FIRSTNAME,\n" +
                "         AC_IDS.LASTNAME,\n" +
                "         AC_IDS.PHONE,\n" +
                "         AC_IDS_BUM.DEPT_NUM,\n" +
                "         AC_IDS_BUM.PERSONNEL_TITLE\n" +
                "         FROM G_MODEL_TO_LOGINID_REL  LEFT JOIN AC_IDS  ON AC_IDS.LOGINID = G_MODEL_TO_LOGINID_REL.LOGINID\n "+
                " LEFT JOIN AC_IDS_BUM  ON AC_IDS_BUM.LOGINID = G_MODEL_TO_LOGINID_REL.LOGINID AND AC_IDS_BUM.BUSINESS_UNIT = G_MODEL_TO_LOGINID_REL.BUSINESS_UNIT \n" +
                " LEFT JOIN G_MODEL_NUMBER ON G_MODEL_NUMBER.MODEL_NUMBER = G_MODEL_TO_LOGINID_REL.MODEL_NUMBER AND G_MODEL_NUMBER.BUSINESS_UNIT = G_MODEL_TO_LOGINID_REL.BUSINESS_UNIT \n"+
                " WHERE 1=1 \n");
        if (!req.getIncludeInactive()) {
            sql.append(" AND (G_MODEL_NUMBER.R_STATUS = 'A') \n");
            sql.append(" AND (AC_IDS.R_STATUS = 'A') \n");
        }
        sql.append(" AND (G_MODEL_TO_LOGINID_REL.BUSINESS_UNIT = :businessUnit)\n" );
        if(!isNullorEmpty(req.getEndUsePartNum())){
            if(req.getEndUsePartNum().contains("%")){
                sql.append(" AND (G_MODEL_TO_LOGINID_REL.MODEL_NUMBER like :endUserPartModelNum)\n ");
            }
            else{
                sql.append(" AND (G_MODEL_TO_LOGINID_REL.MODEL_NUMBER = :endUserPartModelNum)\n ");
            }
        }

         if(!isNullorEmpty(req.getTitle())){
            if(req.getTitle().contains("%")){
                sql.append(" AND (AC_IDS_BUM.PERSONNEL_TITLE like :title ) \n" );
            }
            else{
                sql.append(" AND (AC_IDS_BUM.PERSONNEL_TITLE = :title ) \n" );
            }
        }

        sql.append("ORDER BY G_MODEL_TO_LOGINID_REL.MODEL_NUMBER");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", req.getBusinessUnit());
        if(!isNullorEmpty(req.getTitle())){
            query.setParameter("title", req.getTitle());
        }
        if(!isNullorEmpty(req.getEndUsePartNum())){
            query.setParameter("endUserPartModelNum", req.getEndUsePartNum());
        }

        List<Object[]> queryResponseList = query.list();

        return queryResponseList;

    }

    public List<Object[]> findAssigneeByCommodityCode(FindAssigneeRequestDTO req){
        StringBuilder sql = new StringBuilder(200);
        sql.append("SELECT G_COMM_CODE_TO_LOGIN_REL.COMM_REF_NUM, G_COMM_CODE_TO_LOGIN_REL.LOGINID, AC_IDS.FIRSTNAME, AC_IDS.LASTNAME, AC_IDS.PHONE ,AC_IDS_BUM.PERSONNEL_TITLE, G_COMM_CODE_TO_LOGIN_REL.BUSINESS_UNIT \n");
        sql.append("FROM G_COMM_CODE_TO_LOGIN_REL \n");
        sql.append("LEFT JOIN AC_IDS ON AC_IDS.LOGINID = G_COMM_CODE_TO_LOGIN_REL.LOGINID \n");
        sql.append("LEFT JOIN AC_IDS_BUM ON AC_IDS_BUM.LOGINID = G_COMM_CODE_TO_LOGIN_REL.LOGINID AND AC_IDS_BUM.BUSINESS_UNIT = G_COMM_CODE_TO_LOGIN_REL.BUSINESS_UNIT \n");
        sql.append("WHERE 1=1 \n");
        if (!req.getIncludeInactive()) {
            sql.append("AND (AC_IDS.R_STATUS = 'A') \n");
        }
        if(!isNullorEmpty(req.getCommodityCode())){
            if(req.getCommodityCode().contains("%")){
                sql.append(" AND (G_COMM_CODE_TO_LOGIN_REL.COMM_REF_NUM like :commodityCode) \n");
            }
            else{
                sql.append(" AND (G_COMM_CODE_TO_LOGIN_REL.COMM_REF_NUM = :commodityCode) \n");
            }
        }
        
        sql.append(" AND (G_COMM_CODE_TO_LOGIN_REL.BUSINESS_UNIT = :businessUnit) \n");
        sql.append("ORDER BY G_COMM_CODE_TO_LOGIN_REL.COMM_REF_NUM ");
        
        logger.debug(sql.toString());

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", req.getBusinessUnit());
        if(!isNullorEmpty(req.getCommodityCode())){
            query.setParameter("commodityCode", req.getCommodityCode());
        }

        List<Object[]> queryResponseList = query.list();

        return queryResponseList;

    }

    public Object[] getDrilldownForLogin(FindAssigneeRequestDTO req){
        StringBuilder sql = new StringBuilder(200);

        sql.append(" select DISTINCT ac.loginid,\n" +
                " ac.firstname,\n" +
                " ac.lastname,\n" +
                " ac.email,\n" +
                " ac.insp_stamp_id,\n" +
                " ac.phone,\n" + 
                " ac.phone_extension,\n" +
                " acb.work_shift,\n" +
                " acb.supervisor,\n" +
                " gd.dept_name,\n " +
                " acb.personnel_title,\n" +
                " ac.LOGINID_ALIAS\n" +
                " from ac_ids ac\n" +
                " left join ac_ids_bum acb on acb.loginid = ac.loginid and acb.business_unit = :businessUnit\n " +
                " left join g_departments gd on gd.dept_number = acb.dept_num and gd.business_Unit = :businessUnit\n ");
        
        if (!isNullorEmpty(req.getBuyer())) {
            sql.append(" inner join ac_id_association aca on aca.loginid = ac.loginid");
            //sql.append(" where ac.part_buyer = :buyer");
            //buyer relationship changed one to many 
            sql.append(" where aca.association = :buyer");
            sql.append(" and aca.association_type = 'BUYER'");
        } else if (!isNullorEmpty(req.getPlanner())) {
            sql.append(" inner join ac_id_association aca on aca.loginid = ac.loginid");
            //sql.append(" where ac.part_planner = :planner");
            //planner relationship changed one to many 
            sql.append(" where aca.association = :planner");
            sql.append(" and aca.association_type = 'PLANNER'");
        } else {
            sql.append(" where ac.loginid = :loginid");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", req.getBusinessUnit());

        if (!isNullorEmpty(req.getBuyer())) {
            query.setParameter("buyer", req.getBuyer());
        } else if (!isNullorEmpty(req.getPlanner())) {
            query.setParameter("planner", req.getPlanner());
        } else {
            query.setParameter("loginid", req.getLoginId());
        }        
        
        Object[] response = (Object[]) query.uniqueResult();
        return response;
    }
    
    public List<Object[]> getDrilldownByApprGrp(FindAssigneeRequestDTO req, List<String> businessUnitList){
        StringBuilder sql = new StringBuilder(200);

        sql.append("SELECT GAG.APPROVAL_GROUP,\n" + 
                " GAG.GROUP_NAME,\n" +
                " GREL.LOGINID,\n" +
                " GREL.APPLIES_TO_MODULE,\n" +
                " AC.FIRSTNAME, \n" +
                " AC.LASTNAME\n" +
                " FROM G_APPR_GROUPS GAG\n" +
                " LEFT JOIN G_APPR_GROUPS_TO_LOGIN_REL GREL ON GREL.APPROVAL_GROUP = GAG.APPROVAL_GROUP AND GREL.BUSINESS_UNIT = :business_unit\n" +
                " LEFT JOIN AC_IDS AC ON AC.LOGINID = GREL.LOGINID\n" +
                " WHERE GAG.APPROVAL_GROUP = :approval_group\n" +
                " AND GAG.BUSINESS_UNIT  IN (:businessunitlist)\n" +
                " and grel.use_as_primary = 'T'" +
                " ORDER BY GREL.APPLIES_TO_MODULE, GREL.LOGINID");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("businessunitlist", businessUnitList);
        query.setParameter("approval_group", req.getApprGrp());
        
        List<Object[]> queryResponseList = query.list();
        return queryResponseList;
    }
    
}
