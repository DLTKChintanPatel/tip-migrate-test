package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIdSecgrpRel;
import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
import com.tiptech.tipqadatamodel.domain.Correct;
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class SecurityDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<AcSecurityGroup> getSecurityGroups(String loginId, String businessUnit) {

        StringBuilder sb = new StringBuilder(100);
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
 
}
