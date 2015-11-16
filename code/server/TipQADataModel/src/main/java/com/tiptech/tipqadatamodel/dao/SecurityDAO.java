package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIdSupplierRel;
import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class SecurityDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<AcSecurityGroup> getSecurityGroups(String loginId, String businessUnit) {

        StringBuilder sb = new StringBuilder(2000);
        sb.append(" select asg.AC_SECURITY_GROUP_PK,asg.SECURITY_GROUP,asg.BUSINESS_UNIT,asg.SECURITY_DESC,asg.ITAR_ALLOW_FIND_PART_FORM,");
        sb.append("asg.ITAR_ALLOW_FIND_PROCESS_FORM,asg.ALLOW_DASHBOARD_CONFIG,asg.ALLOW_PROPRIETARY_ATTACHMENTS,asg.ALLOW_DENY_CA_TYPE,");
        sb.append("asg.ALLOW_DENY_CH_TYPE,asg.ALLOW_DENY_DM_TYPE,asg.ALLOW_DENY_NC_TYPE,asg.ALLOW_DENY_AM_TYPE,");
        sb.append("asg.ALLOW_DENY_SPR_TYPE,asg.ALLOW_ENTERPRISE_ID_CHANGE,asg.ALLOW_TO_REPRINT_SERIALNUM,asg.ENABLE_PART_CONTROL,");
        sb.append("asg.ALLOW_PART_HOLD_RELEASE,asg.ALLOW_COMB_ACCESS_TO_TOOLTYPES,asg.R_STATUS,asg.ALLOW_WO_CLOSE_VERIFICATION,");
        sb.append("asg.ALLOW_AM_USE_CRITERIA_STATUS,asg.ALLOW_GT_USE_CRITERIA_STATUS,asg.ALLOW_IP_USE_CRITERIA_STATUS,asg.ALLOW_RI_USE_CRITERIA_STATUS,");
        sb.append("asg.ALLOW_VIEW_ARCHIVE,asg.ALLOW_QUERY_LBU_CODE_MAINT,asg.ALLOW_MODIFY_ALT_OPERATION,asg.LIMIT_USER_TO_CURR_OP ");
        sb.append(" from AC_ID_SECGRP_REL aisr ");
        sb.append(" join AC_SECURITY_GROUP asg on aisr.BUSINESS_UNIT = asg.BUSINESS_UNIT");
        sb.append("   and (aisr.SECURITY_GROUP = asg.SECURITY_GROUP) ");
        sb.append(" where (aisr.loginid = :LOGINID) ");
        sb.append("   and (aisr.business_unit = :BUSINESS_UNIT) ");
        sb.append("   and (asg.R_STATUS = 'A')");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.addEntity(AcSecurityGroup.class);
        query.setParameter("LOGINID", loginId);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        List securityGroups = query.list();
        return securityGroups;
    }

    public Map getMenuAccess(List securityGroupList, String businessUnit) {
        StringBuilder sb = new StringBuilder(2000);
        sb.append("SELECT MA.ACCESS_TYPE, MNU.MENU_ITEM, MNU.MODULE_TYPE, MNU.PARENT_MENU_ID ");
        sb.append("FROM AC_MODULE_ACCESS MA, AC_MENU MNU ");
        sb.append("WHERE MA.MENU_ID = MNU.MENU_ID ");
        sb.append("AND MA.BUSINESS_UNIT = :BUSINESS_UNIT ");
        sb.append("AND MA.SECURITY_GROUP IN ( :SECURITYGROUP ) ");
        sb.append("AND BUSINESS_UNIT = MA.BUSINESS_UNIT ");
        sb.append("AND MA.MODULE_TYPE = 'PS' ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameterList("SECURITYGROUP", securityGroupList);
        List menuAccessList = query.list();

        Map menuAccessMap = new HashMap(40);
        for (Object o : menuAccessList) {
            MenuItemDTO menuItemDTO = new MenuItemDTO();
            Object j[] = (Object[]) o;
            menuItemDTO.setAccessType((String) j[0]);
            menuItemDTO.setMenuItem((String) j[1]);
            menuItemDTO.setModuleType((String) j[2]);
            BigDecimal bd = ((BigDecimal) j[3]);
            menuItemDTO.setParentMenuId(bd.longValue());
            menuAccessMap.put(menuItemDTO.getMenuItem(), menuItemDTO);
        }
        return menuAccessMap;
    }

    public AcIdSupplierRel getAcidSupplierRel(String loginId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AcIdSupplierRel.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.eq("isDefault", "T"));
        AcIdSupplierRel acIdSupplierRel = (AcIdSupplierRel) cr.uniqueResult();
        return acIdSupplierRel;
    }

}
