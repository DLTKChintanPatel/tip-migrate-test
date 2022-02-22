// LINT_TAG 90011802DE0C13578CF0DCA872994E82A0C5D16A2E623D8A9B429BD285E147B0

package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GProgramCodeRel;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import java.sql.SQLException;
import java.util.List;

import static java.util.Objects.isNull;

@Component(value = "ProgramAccess")
@Scope("singleton")
public class ProgramAccess {

    final static Logger logger = LogManager.getLogger( ProgramAccess.class );

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    public String createProgramAllowDenySQL ( String programField, String loginId, String businessUnit, boolean clean) throws SQLException {
        GBusinessUnit busUnit = businessUnitDAO.getGBusinessUnit(businessUnit);

        if(busUnit != null && "T".equals(busUnit.getgBusinessUnitExt().getActivateAcByProgCode())) {
            String programCodeAccess = getProgramCodeAccess(busUnit, loginId);
            return StringHelper.isNullorEmpty(programCodeAccess) ? "" : createProgramAllowDenySQL(programField, programCodeAccess, loginId, businessUnit, clean);
        } else {
            return "";
        }
    }

    public String createProgramAllowDenySQL( String projectField, String loginId, String businessUnit) throws SQLException {
        return createProgramAllowDenySQL(projectField, loginId, businessUnit, true);
    }

    public String createProgramAllowDenySQL(String programField, String programAccessType, String loginId, String businessUnit,
                                             boolean clean) {
        StringBuilder programSelect = new StringBuilder(1024);
        StringBuilder programRelSelect = new StringBuilder(1024);;
        String isNotIn = "";
        String nullAllow = "";
        StringBuilder result = new StringBuilder(1024);


        programSelect.append(programField);
        programRelSelect.append("PROGRAM_CODE");


        if ("D".equals(programAccessType)) {
            isNotIn = " NOT";
            nullAllow = " OR (" + programField + " IS NULL)";
        }

        result.append("AND (").append(programSelect).append(isNotIn).append(" IN (SELECT ").append(programRelSelect);
        result.append(" FROM G_PROGRAM_CODE_REL WHERE LOGINID = ");

        if (clean) {
            result.append("'").append(loginId).append("' AND BUSINESS_UNIT = '").append(businessUnit).append("')");
        } else {
            result.append(":loginId AND BUSINESS_UNIT = :businessUnit)");
        }

        result.append(nullAllow);
        result.append(")");

        return result.toString();
    }

    public NativeQuery ProgAccessDataBind (NativeQuery query, String loginId, String businessUnit ) {
        query.setParameter( "loginId", loginId );
        query.setParameter( "businessUnit", businessUnit );
        return query;
    }

    public void addProgramAccessCriteriaQuery(Criteria cr, String propertyName, String loginId, String businessUnit,
                                              List<String> businessUnits) throws SQLException {
        GBusinessUnit busUnit = businessUnitDAO.getGBusinessUnit(businessUnit);
        String programCodeAccess = getProgramCodeAccess(busUnit, loginId);

        if (!StringHelper.isNullorEmpty(loginId) && !StringHelper.isNullorEmpty(programCodeAccess) && !isNull(busUnit)
                && "T".equals(busUnit.getgBusinessUnitExt().getActivateAcByProgCode())) {
            DetachedCriteria detachedCr = DetachedCriteria.forClass(GProgramCodeRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnits));
            detachedCr.add(Restrictions.eq("loginid", loginId));

            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("programCode")));
            if ("D".equals(programCodeAccess)) {
                cr.add(Subqueries.propertyNotIn(propertyName, detachedCr));
            } else if ("A".equals(programCodeAccess)) {
                cr.add(Subqueries.propertyIn(propertyName, detachedCr));
            }
        }
    }

    private String getProgramCodeAccess(GBusinessUnit busUnit, String loginId) throws SQLException {
        AcIdsBum userBuInfo = businessUnitDAO.getAcIdsBumByBusinessUnitAndLoginId(busUnit.getBusinessUnit(), loginId, busUnit.getRevisedBy());
        if ( userBuInfo == null ) {
            return "";
        } else {
            return userBuInfo.getProgramCodeAccess();
        }
    }

}
