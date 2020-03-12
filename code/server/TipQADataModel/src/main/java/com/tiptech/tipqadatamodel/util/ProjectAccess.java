// LINT_TAG DEE27CE1E27E2792C010CF732F5E004D928B2C210D3C13D8C8F80C935249BEC6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

/**
 *
 * @author Dhaivat
 */
@Component(value = "ProjectAccess")
@Scope("singleton")
public class ProjectAccess {

    final static Logger logger = LogManager.getLogger( ProjectAccess.class );

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    public String createProjectSQL ( String projectField, String loginId, String businessUnit, boolean clean ) {
        GBusinessUnit busUnit = businessUnitDAO.getGBusinessUnit( businessUnit );

        if(busUnit != null && "T".equals(busUnit.getActivateProjAccs())) {
            AcIdsBum userBuInfo = businessUnitDAO.getAcIdsBum( loginId, businessUnit );
            if ( userBuInfo == null ) {
                return null;
            }

            Long leftSignificantDigits = busUnit.getSigNumOfPrjCh();
            if ( leftSignificantDigits == null ) {
                leftSignificantDigits = Long.valueOf(0L);
            }
            String includeNull = busUnit.getInclNullProjects();
            String accessType = userBuInfo.getProjectAccess();

            String sub = ConnectionStats.USED_DATABASE.equals( ConnectionStats.SUPPORTED_DATABASES.ORACLE ) ? "SUBSTR" : "SUBSTRING";

            return CreateProjectSQL(projectField, accessType, loginId, businessUnit, leftSignificantDigits, includeNull, sub, clean);
        } else {
            return "";
        }
    }
    
    public String createProjectSQL( String projectField, String loginId, String businessUnit) {
        return createProjectSQL(projectField, loginId, businessUnit, false);
    }

    public String CreateProjectSQL ( String projectField, String projectAccessType, String loginId, String businessUnit, long leftProjectDigits, String includeNullProjects, String sub, boolean clean ) {
        StringBuilder projectSelect = new StringBuilder(1024);;
        StringBuilder projectRelSelect = new StringBuilder(1024);;
        String isNotIn = "";
        StringBuilder result = new StringBuilder(1024);

        if ( leftProjectDigits > 0 ) {
            projectSelect.append(sub).append("(");
            projectRelSelect.append(sub).append("(");

            projectSelect.append(projectField).append(", 1, ").append(leftProjectDigits).append(")");
            projectRelSelect.append("PROJECT, 1, ").append(leftProjectDigits).append(")");
        } else {
            projectSelect.append(projectField);
            projectRelSelect.append("PROJECT");
        }

        if ( !( "A".equals( projectAccessType ) ) ) {
            isNotIn = " NOT";
        }

        result.append("AND (").append(projectSelect).append(isNotIn).append(" IN (SELECT ").append(projectRelSelect);
        result.append(" FROM G_PROJECT_ID_REL WHERE LOGINID = ");
        if (clean) {
            result.append("'").append(loginId).append("' AND BUSINESS_UNIT = '").append(businessUnit).append("')");
        } else {
            result.append(":loginId AND BUSINESS_UNIT = :businessUnit)");
        }
        
        if ( "T".equals( includeNullProjects ) ) {
            result.append(" OR (").append(projectField).append(" IS NULL)");
        }

        result.append(")");

        return result.toString();
    }
    
    public String CreateProjectSQL ( String projectField, String projectAccessType, String loginId, String businessUnit, long leftProjectDigits, String includeNullProjects ) {
        String sub = ConnectionStats.USED_DATABASE.equals( ConnectionStats.SUPPORTED_DATABASES.ORACLE ) ? "SUBSTR" : "SUBSTRING";
        return CreateProjectSQL(projectField, projectAccessType, loginId, businessUnit, leftProjectDigits, includeNullProjects, sub, false);
    }

    public NativeQuery ProjAccessDataBind (NativeQuery query, String loginId, String businessUnit ) {
        query.setParameter( "loginId", loginId );
        query.setParameter( "businessUnit", businessUnit );

        return query;
    }

}
