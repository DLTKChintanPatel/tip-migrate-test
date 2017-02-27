//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.ApprovalGroupToLoginDTO;
import com.tiptech.tipqadatamodel.dto.FindApprGrpResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindPersonResponseDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "FindPersonOrApprGrpDAO")
@Transactional
public class FindPersonOrApprGrpDAO extends BaseDAO{

    public List<FindPersonResponseDTO> getPersons(String businessUnit, String loginId, String firstName, String lastName, String department, String email, String approvalGroup) throws Exception{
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
        sql.append("AND (AC.R_STATUS='A') \n");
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
            sql.append("AND AC.LOGINID IN (SELECT DISTINCT LOGINID FROM AC_ID_SECGRP_REL WHERE (BUSINESS_UNIT = :businessUnit) AND LOGINID IN (SELECT LOGINID FROM AC_IDS WHERE R_STATUS = 'A' AND SECURITY_GROUP IN (SELECT SECURITY_GROUP FROM G_SEC_TO_APPR_GRP WHERE APPROVAL_GROUP = :approvalGroup AND BUSINESS_UNIT = :businessUnit)))");
        }
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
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
    
    public List<FindApprGrpResponseDTO> getApprovals(String moduleType, String businessUnit, String masterBusinessUnit, String approvalGroup, String description) throws Exception{
        if (businessUnit == null){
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
            sql.append("WHERE (G_APPR_GROUPS.BUSINESS_UNIT in (:businessUnit, :MBU)) \n");
        } else {
            sql.append("SELECT APPROVAL_GROUP, GROUP_NAME, '' as LOGINID, BUSINESS_UNIT, FORCE_LOGINID_USE \n");
            sql.append("FROM G_APPR_GROUPS \n");
            sql.append("WHERE BUSINESS_UNIT in (:businessUnit, :MBU) \n");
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
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("MBU", masterBusinessUnit);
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
    
    public List<ApprovalGroupToLoginDTO> getApprovalGroupToLogins(String approvalGroup, String module, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        
        sql.append("SELECT G_APPR_GROUPS_TO_LOGIN_REL.APPROVAL_GROUP, ");
        sql.append(" G_APPR_GROUPS_TO_LOGIN_REL.LOGINID, AC_IDS.FIRSTNAME, AC_IDS.LASTNAME, ");
        sql.append(" G_APPR_GROUPS_TO_LOGIN_REL.USE_AS_PRIMARY ");
        sql.append(" FROM G_APPR_GROUPS_TO_LOGIN_REL, AC_IDS ");
        sql.append(" WHERE (G_APPR_GROUPS_TO_LOGIN_REL.APPROVAL_GROUP = :APPROVAL_GROUP) ");
        sql.append(" AND (G_APPR_GROUPS_TO_LOGIN_REL.APPLIES_TO_MODULE = :APPLIES_TO_MODULE) ");
        sql.append(" AND (G_APPR_GROUPS_TO_LOGIN_REL.BUSINESS_UNIT = :BUSINESS_UNIT) ");
        sql.append(" AND (G_APPR_GROUPS_TO_LOGIN_REL.LOGINID = AC_IDS.LOGINID) ");
        
        if (!StringHelper.isNullorEmpty(module)) {
            sql.append(" AND (AC_IDS.RECEIVE_").append(module).append("_EMAIL = 'T') ");
        }
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        
        query.setParameter("APPROVAL_GROUP", approvalGroup);
        query.setParameter("APPLIES_TO_MODULE", module);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        List<ApprovalGroupToLoginDTO> response = new ArrayList();
        //Convert query response to return type:
        for (Object[] queryResponse : queryResponseList) {
            response.add(new ApprovalGroupToLoginDTO(queryResponse));
        }
        return response;
    }
}
