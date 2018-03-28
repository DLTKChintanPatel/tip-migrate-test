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
import org.hibernate.SQLQuery;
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

    public String createProjectSQL ( String projectField, String loginId, String businessUnit ) {
        AcIdsBum userBuInfo = businessUnitDAO.getAcIdsBum( loginId, businessUnit );
        GBusinessUnit busUnit = businessUnitDAO.getGBusinessUnit( businessUnit );

        if ( userBuInfo == null || busUnit == null ) {
            return null;
        }

        Long leftSignificantDigits = busUnit.getSigNumOfPrjCh();
        if ( leftSignificantDigits == null ) {
            leftSignificantDigits = Long.valueOf(0L);
        }
        String includeNull = busUnit.getInclNullProjects();
        String accessType = userBuInfo.getProjectAccess();

        return CreateProjectSQL(projectField, accessType, loginId, businessUnit, leftSignificantDigits, includeNull);
    }

    public String CreateProjectSQL ( String projectField, String projectAccessType, String loginId, String businessUnit, long leftProjectDigits, String includeNullProjects ) {
        String projectSelect;
        String projectRelSelect;
        String isNotIn = "";
        String result = "";

        if ( leftProjectDigits > 0 ) {
            if ( ConnectionStats.USED_DATABASE.equals( ConnectionStats.SUPPORTED_DATABASES.ORACLE ) ) {
                projectSelect = "SUBSTR(";
                projectRelSelect = "SUBSTR(";
            } else {
                projectSelect = "SUBSTRING(";
                projectRelSelect = "SUBSTRING(";
            }

            projectSelect = projectSelect + projectField + ", 1," + leftProjectDigits + ")";
            projectRelSelect = projectRelSelect + "PROJECT, 1," + leftProjectDigits + ")";
        } else {
            projectSelect = projectField;
            projectRelSelect = "PROJECT";
        }

        if ( !( "A".equals( projectAccessType ) ) ) {
            isNotIn = "NOT";
        }

        result = "AND (" + projectSelect + " " + isNotIn + " IN (SELECT " + projectRelSelect + " FROM G_PROJECT_ID_REL WHERE LOGINID = :loginId and BUSINESS_UNIT = :businessUnit )";

        if ( "T".equals( includeNullProjects ) ) {
            result = result + " OR (" + projectField + " IS NULL)";
        }

        result = result + ")";

        return result;
    }

    public SQLQuery ProjAccessDataBind ( SQLQuery query, String loginId, String businessUnit ) {
        query.setParameter( "loginId", loginId );
        query.setParameter( "businessUnit", businessUnit );

        return query;
    }

}
