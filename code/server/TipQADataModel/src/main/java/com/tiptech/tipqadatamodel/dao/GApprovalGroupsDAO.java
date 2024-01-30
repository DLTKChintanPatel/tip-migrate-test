// LINT_TAG 2AA309D8C0CEC3B87D158ACCDF494B37868947BC31D7D61708311371A5085F4E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GApprGrpSuppRel;
import com.tiptech.tipqadatamodel.domain.GApprGrpSuppRelAudit;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.dto.ApprovalGroupSuppRelDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.lang.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

/**
 *
 * @author Dhaivat
 */

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

@Repository(value = "GApprovalGroupsDAO")
@Transactional
public class GApprovalGroupsDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger(GApprovalGroupsDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
   
    public GApprGroups getGApprovalGroups(List<String> buList, String approvalGroup) {
        return getGApprovalGroups(buList, approvalGroup, "A");
    }
    
    public GApprGroups getGApprovalGroups(List<String> businessUnitList, String approvalGroup, String rstatus) {
        return getGApprovalGroups(null, businessUnitList, approvalGroup, rstatus);
    }

    public GApprGroups getGApprovalGroups(Session session, List<String> businessUnitList, String approvalGroup, String rstatus) {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (StringUtils.isNotEmpty(rstatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rstatus));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "approvalGroup", approvalGroup));
        List<GApprGroups> glist = queryList(GApprGroups.class, conditions, session);
        if(glist == null || glist.isEmpty()) {
            return null;
        }
        GApprGroups gApprGroupRecord = null;
        for(GApprGroups gag : glist) {
            if (businessUnitList.get(0).equals(gag.getBusinessUnit())) {
                gApprGroupRecord = gag;
                break;
            }
        }
        if(gApprGroupRecord == null) {
            gApprGroupRecord = glist.get(0);
        }
        return gApprGroupRecord;
    }
    
    
    public List<GApprGroups> getApprovalGroups(
            List<String> businessUnitList, 
            String approvalGroup,
            String approvalGrpDesc,
            String forceLoginIDUse,
            String sendReminderEmail,
            String rStatus,
            String supplierNumber,
            String siteCode) {

        List<GApprGroups> approvalGroupsList = null;
        try {
            StringBuilder sb = new StringBuilder(2000);
            sb.append(" Select Distinct\n");
            sb.append("G_APPR_GROUPS.AM_EMAIL_USER,\n");
            sb.append("G_APPR_GROUPS.APPROVAL_GROUP,\n");
            sb.append("G_APPR_GROUPS.BUSINESS_UNIT,\n");
            sb.append("G_APPR_GROUPS.CA_EMAIL_USER,\n");
            sb.append("G_APPR_GROUPS.CH_EMAIL_USER,\n");
            sb.append("G_APPR_GROUPS.FORCE_LOGINID_USE,\n");
            sb.append("G_APPR_GROUPS.G_APPR_GROUPS_PK,\n");
            sb.append("G_APPR_GROUPS.GROUP_NAME,\n");
            sb.append("G_APPR_GROUPS.NC_EMAIL_USER,\n");
            sb.append("G_APPR_GROUPS.R_STATUS,\n");
            sb.append("G_APPR_GROUPS.SEND_REMINDER_EMAIL,\n");
            sb.append("G_APPR_GROUPS.TM_EMAIL_USER\n");
            sb.append("from G_APPR_GROUPS\n");
            sb.append("Left Join G_APPR_GRP_SUPP_REL\n");
            sb.append("on G_APPR_GROUPS.APPROVAL_GROUP = G_APPR_GRP_SUPP_REL.APPROVAL_GROUP\n");
            sb.append("and G_APPR_GROUPS.BUSINESS_UNIT=G_APPR_GRP_SUPP_REL.BUSINESS_UNIT\n");
            sb.append("Where (1=1)\n");

            if (!StringHelper.isNullorEmpty(approvalGroup)) {
                if (approvalGroup.contains("%") || approvalGroup.contains("_")) {
                    sb.append("And G_APPR_GROUPS.APPROVAL_GROUP Like (:approvalGroup)\n");
                } else {
                    sb.append("And G_APPR_GROUPS.APPROVAL_GROUP = :approvalGroup\n");
                }
            }

            if (!StringHelper.isNullorEmpty(approvalGrpDesc)) {
                if (approvalGrpDesc.contains("%") || approvalGrpDesc.contains("_")) {
                    sb.append("And G_APPR_GROUPS.GROUP_NAME Like (:approvalGrpDesc)\n");
                } else {
                    sb.append("And G_APPR_GROUPS.GROUP_NAME = :approvalGrpDesc\n");
                }
            }

            if (!StringHelper.isNullorEmpty(forceLoginIDUse)) {
                sb.append("And G_APPR_GROUPS.FORCE_LOGINID_USE = (:forceLoginIDUse)\n");
            }
            if (!StringHelper.isNullorEmpty(sendReminderEmail)) {
                sb.append("And G_APPR_GROUPS.SEND_REMINDER_EMAIL = (:sendReminderEmail)\n");
            }
            if (!StringHelper.isNullorEmpty(rStatus)) {
                sb.append("And G_APPR_GROUPS.R_STATUS = (:rStatus)\n");
            }

            if (businessUnitList != null && !businessUnitList.isEmpty()) {
                sb.append("And G_APPR_GROUPS.BUSINESS_UNIT In (:businessUnitList)\n");
            }

            if (!StringHelper.isNullorEmpty(supplierNumber)) {
                if (supplierNumber.contains("%") || supplierNumber.contains("_")) {
                    sb.append("And G_APPR_GRP_SUPP_REL.SUPPLIER_NUMBER Like (:supplierNumber)\n");
                } else {
                    sb.append("And G_APPR_GRP_SUPP_REL.SUPPLIER_NUMBER = :supplierNumber\n");
                }
            }

            if (!StringHelper.isNullorEmpty(siteCode)) {
                if (siteCode.contains("%") || siteCode.contains("_")) {
                    sb.append("And G_APPR_GRP_SUPP_REL.SITE_CODE Like (:siteCode)\n");
                } else {
                    sb.append("And G_APPR_GRP_SUPP_REL.SITE_CODE = (:siteCode)\n");
                }
            }
            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sb.toString());
            query.addEntity(GApprGroups.class);

            if (!StringHelper.isNullorEmpty(approvalGroup)) {
                query.setParameter("approvalGroup", approvalGroup);
            }

            if (!StringHelper.isNullorEmpty(approvalGrpDesc)) {
                query.setParameter("approvalGrpDesc", approvalGrpDesc);
            }

            if (!StringHelper.isNullorEmpty(forceLoginIDUse)) {
                query.setParameter("forceLoginIDUse", forceLoginIDUse);
            }
            if (!StringHelper.isNullorEmpty(sendReminderEmail)) {
                query.setParameter("sendReminderEmail", sendReminderEmail);
            }
            if (!StringHelper.isNullorEmpty(rStatus)) {
                query.setParameter("rStatus", rStatus);
            }

            if (businessUnitList != null && !businessUnitList.isEmpty()) {
                query.setParameter("businessUnitList", businessUnitList);
            }

            if (!StringHelper.isNullorEmpty(supplierNumber)) {
                query.setParameter("supplierNumber", supplierNumber);
            }

            if (!StringHelper.isNullorEmpty(siteCode)) {
                query.setParameter("siteCode", siteCode);
            }

            approvalGroupsList = query.list();

        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        return approvalGroupsList;
    }
    
    
    public boolean saveGAppGroups(GApprGroups group, boolean isNew) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(isNew) {
                session.persist(group);
            } else {
                session.update(group);
            }
            tx.commit();
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return true;
    }

    public List<GApprGroups> getApprovalGroupsList(List<String> approvalGroups, List<String> businessUnitList) {
        List<GApprGroups> approvalGroupsList = null;
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "approvalGroup", approvalGroups));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        approvalGroupsList = queryList(GApprGroups.class, conditions);

        return approvalGroupsList;
    }

    public List<GApprGroupsToLoginRel> getApprovalGroupToLoginRelList(List<String> approvalGroups, List<String> businessUnitList) {
        List<GApprGroupsToLoginRel> apprGroupsToLoginRels = null;
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "approvalGroup", approvalGroups));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        apprGroupsToLoginRels = queryList(GApprGroupsToLoginRel.class, conditions);

        return apprGroupsToLoginRels;
    }

    public boolean addOrDeleteApprGrSuppRel(List<GApprGrpSuppRel> gApprGrpSuppRelList,boolean isDelete) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            for (GApprGrpSuppRel apprGroupSuppRel : gApprGrpSuppRelList) {
                if(isDelete) {
                    session.delete(apprGroupSuppRel);
                } else {
                    session.save(apprGroupSuppRel);
                }
                GApprGrpSuppRelAudit gApprGrpSuppRelAudit = new GApprGrpSuppRelAudit();
                PropertyHelper.copyProperties(apprGroupSuppRel,gApprGrpSuppRelAudit);
                gApprGrpSuppRelAudit.setgApprGrpSuppRelAuditPk(0L);
                gApprGrpSuppRelAudit.setRecordStatus(isDelete ? "REMOVED" : "ADDED");
                session.save(gApprGrpSuppRelAudit);
            }
            tx.commit();
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return true;
    }

    public GApprGrpSuppRel getGApprGrpSuppRelByPk(long gApprGrpSuppRelPk) {
        List<QueryCondition> criteriaList = new ArrayList<>();
        criteriaList.add(new QueryCondition(ConditionType.EQ, "gApprGrpSuppRelPk", gApprGrpSuppRelPk));
        return querySingle(GApprGrpSuppRel.class, criteriaList);
    }

    public List<ApprovalGroupSuppRelDTO> getApprGroupSuppAccessList(
            String approvalGroup, String businessUnit, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT AGSR.G_APPR_GRP_SUPP_REL_PK, AGSR.SUPPLIER_NUMBER, GV.V_NAME, ");
        sql.append(" AGSR.SITE_CODE, AGSR.WHO_MODIFIED, AGSR.DATE_MODIFIED ");
        sql.append(" FROM G_APPR_GRP_SUPP_REL AGSR ");
        sql.append(" LEFT JOIN G_VENDOR GV ON (AGSR.SUPPLIER_NUMBER = GV.V_NUMBER) ");
        sql.append(" AND (GV.BUSINESS_UNIT IN (:businessUnitList)) ");
        sql.append(" WHERE AGSR.APPROVAL_GROUP = :approvalGroup ");
        sql.append(" AND AGSR.BUSINESS_UNIT = :businessUnit");
        sql.append(" ORDER BY AGSR.SUPPLIER_NUMBER ASC ");

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createSQLQuery(sql.toString());

        query.setParameter("approvalGroup", approvalGroup);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("businessUnitList", businessUnitList);

        List<Object[]> resultList = query.list();

        List<ApprovalGroupSuppRelDTO> result = resultList
                .stream()
                .map(approvalGroupSupplierSingleResult -> new ApprovalGroupSuppRelDTO(approvalGroupSupplierSingleResult))
                .collect(Collectors.toList());

        return result;
    }

    public List<ApprovalGroupSuppRelDTO> getApprGroupSuppAccessAuditList(
            String approvalGroup, String businessUnit, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();

        sql.append(" SELECT AGSRA.G_APPR_GRP_SUPP_REL_AUDIT_PK, AGSRA.SUPPLIER_NUMBER, GV.V_NAME, ");
        sql.append(" AGSRA.SITE_CODE, AGSRA.WHO_MODIFIED, AGSRA.DATE_MODIFIED, AGSRA.RECORD_STATUS ");
        sql.append(" FROM G_APPR_GRP_SUPP_REL_AUDIT AGSRA ");
        sql.append(" LEFT JOIN G_VENDOR GV ON (AGSRA.SUPPLIER_NUMBER = GV.V_NUMBER) ");
        sql.append(" AND (GV.BUSINESS_UNIT IN (:businessUnitList)) ");
        sql.append(" WHERE AGSRA.APPROVAL_GROUP = :approvalGroup ");
        sql.append(" AND AGSRA.BUSINESS_UNIT = :businessUnit");
        sql.append(" ORDER BY AGSRA.DATE_MODIFIED  ");

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createSQLQuery(sql.toString());

        query.setParameter("approvalGroup", approvalGroup);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("businessUnitList", businessUnitList);

        List<Object[]> resultList = query.list();

        List<ApprovalGroupSuppRelDTO> result = resultList
                .stream()
                .map(approvalGroupSupplierSingleResult -> new ApprovalGroupSuppRelDTO(approvalGroupSupplierSingleResult))
                .collect(Collectors.toList());

        return result;
    }
}
