// LINT_TAG F597C37651AAC608F18EBFB87EE02F2524DAA8890F99B75D7F17D0A87F6F30D1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GProjectIdRel;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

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

    public <T> Predicate getProjectIdRelation(CriteriaBuilder builder, Root<T> root, Subquery<String> subquery, String loginId, String businessUnit, String projectNumberAccess, String inclNullProjects, Long leftProjectDigits) {
        Root<GProjectIdRel> subRoot = subquery.from(GProjectIdRel.class);
        List<Predicate> subPredicates = new ArrayList<>();
        Predicate projectNumberPredicate = null;
        Predicate subPredicate = null;
        Predicate nullPredicate = null;
        subPredicates.add(builder.in(subRoot.get("businessUnit")).value(businessUnit));
        subPredicates.add(builder.equal(subRoot.get("loginid"), loginId));
        subquery.select(leftProjectDigits > 0L ?
                        builder.substring(subRoot.get("project"), 1, Math.toIntExact(leftProjectDigits))
                        : subRoot.get("project"))
                .where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])))
                .groupBy(subRoot.get("project"));
        if ("D".equals(projectNumberAccess)) {
            subPredicate = builder.not(builder.in(leftProjectDigits > 0L ? builder.substring(root.get("project"), 1, Math.toIntExact(leftProjectDigits)) : root.get("project")).value(subquery));
        } else if ("A".equals(projectNumberAccess)) {
            subPredicate = builder.in(leftProjectDigits > 0L ? builder.substring(root.get("project"), 1, Math.toIntExact(leftProjectDigits)) : root.get("project")).value(subquery);
        }
        if("T".equals(inclNullProjects)) {
            nullPredicate = builder.isNull(root.get("project"));
        }
        projectNumberPredicate = !isNull(nullPredicate) ? builder.or(subPredicate, nullPredicate) : subPredicate;
        return projectNumberPredicate;
    }

    public String getProjectAccess(GBusinessUnit busUnit, String loginId) throws SQLException {
        AcIdsBum userBuInfo = businessUnitDAO.getAcIdsBumByBusinessUnitAndLoginId(busUnit.getBusinessUnit(), loginId, busUnit.getRevisedBy());
        if ( userBuInfo == null ) {
            return "";
        } else {
            return userBuInfo.getProjectAccess();
        }
    }

}
