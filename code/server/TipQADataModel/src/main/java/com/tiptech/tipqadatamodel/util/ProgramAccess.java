// LINT_TAG 2CA70178443F9DBE002CA945BA3D4DB8CA5D3274CAB9723E2D7D2BDB4447FA1A

package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.domain.*;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import jakarta.persistence.criteria.*;
import java.sql.SQLException;
import java.util.ArrayList;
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

        if(busUnit != null && busUnit.getgBusinessUnitExt() != null && "T".equals(busUnit.getgBusinessUnitExt().getActivateAcByProgCode())) {
            String programCodeAccess = getProgramCodeAccess(busUnit, loginId);
            return StringHelper.isNullorEmpty(programCodeAccess) ? "" : createProgramAllowDenySQL(programField, programCodeAccess, loginId, businessUnit, clean);
        } else {
            return "";
        }
    }

    public String createProgramAllowDenySQL( String projectField, String loginId, String businessUnit) throws SQLException {
        return createProgramAllowDenySQL(projectField, loginId, businessUnit, true);
    }

    public String createProgramAllowDenySQL(String programField, String loginId, List<String> businessUnits, boolean clean) throws SQLException {
        if (businessUnits == null || businessUnits.isEmpty()) {
            return "";
        }

        String programCodeAccessFound = null;

        for (String businessUnit : businessUnits) {
            GBusinessUnit busUnit = businessUnitDAO.getGBusinessUnit(businessUnit);

            if (busUnit != null && busUnit.getgBusinessUnitExt() != null && "T".equals(busUnit.getgBusinessUnitExt().getActivateAcByProgCode())) {
                String programCodeAccess = getProgramCodeAccess(busUnit, loginId);
                if ("A".equals(programCodeAccess)) {
                    return createProgramAllowDenySQL(programField, programCodeAccess, loginId, businessUnits, clean);
                } else if (!StringHelper.isNullorEmpty(programCodeAccess)) {
                    if (programCodeAccessFound == null) {
                        programCodeAccessFound = programCodeAccess;
                    }
                }
            }
        }

        if (programCodeAccessFound != null) {
            return createProgramAllowDenySQL(programField, programCodeAccessFound, loginId, businessUnits, clean);
        }

        return "";
    }

    public String createProgramAllowDenySQL(String programField, String loginId, List<String> businessUnits) throws SQLException {
        return createProgramAllowDenySQL(programField, loginId, businessUnits, true);
    }

    public String createProgramAllowDenySQL(String programField, String programAccessType, String loginId, String businessUnit,
                                             boolean clean) {
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(businessUnit);
        return createProgramAllowDenySQL(programField, programAccessType, loginId, businessUnits, clean);
    }

    public String createProgramAllowDenySQL(String programField, String programAccessType, String loginId, List<String> businessUnits,
                                             boolean clean) {
        StringBuilder programSelect = new StringBuilder(1024);
        StringBuilder programRelSelect = new StringBuilder(1024);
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
            result.append("'").append(loginId).append("' AND BUSINESS_UNIT IN (");
            for (int i = 0; i < businessUnits.size(); i++) {
                if (i > 0) {
                    result.append(", ");
                }
                result.append("'").append(businessUnits.get(i)).append("'");
            }
            result.append("))");
        } else {
            result.append(":loginId AND BUSINESS_UNIT IN (:businessUnits))");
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

    public void addProgramAccessCriteriaQuery(CriteriaBuilder builder, CriteriaQuery<GProgramCode> criteriaQuery, Root<GProgramCode> root, List<Predicate> predicates,
                                              String propertyName, String loginId, String businessUnit, List<String> businessUnits) throws SQLException {
        GBusinessUnit busUnit = businessUnitDAO.getGBusinessUnit(businessUnit);
        String programCodeAccess = getProgramCodeAccess(busUnit, loginId);

        if (!StringHelper.isNullorEmpty(loginId) && !StringHelper.isNullorEmpty(programCodeAccess) && !isNull(busUnit)
                && "T".equals(busUnit.getgBusinessUnitExt().getActivateAcByProgCode())) {
            Subquery<String> subquery = criteriaQuery.subquery(String.class);
            Root<GProgramCodeRel> subRoot = subquery.from(GProgramCodeRel.class);
            List<Predicate> subPredicates = new ArrayList<>();
            subPredicates.add(builder.in(subRoot.get("businessUnit")).value(businessUnits));
            subPredicates.add(builder.equal(subRoot.get("loginid"), loginId));
            subquery.select(subRoot.get("programCode"))
                    .where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])))
                    .groupBy(subRoot.get("programCode"));
            if ("D".equals(programCodeAccess)) {
                predicates.add(builder.not(builder.in(root.get(propertyName)).value(subquery)));
            } else if ("A".equals(programCodeAccess)) {
                predicates.add(builder.in(root.get(propertyName)).value(subquery));
            }
        }
    }

    public <T> Predicate getProgramCodeRelation(CriteriaBuilder builder, Root<T> root, Subquery<String> subquery, String loginId, String businessUnit, String programCodeAccess) {
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(businessUnit);
        return getProgramCodeRelation(builder, root, subquery, loginId, businessUnits, programCodeAccess);
    }
    
    public <T> Predicate getProgramCodeRelation(CriteriaBuilder builder, Root<T> root, Subquery<String> subquery, String loginId, List<String> businessUnits, String programCodeAccess) {
        Root<GProgramCodeRel> subRoot = subquery.from(GProgramCodeRel.class);
        List<Predicate> subPredicates = new ArrayList<>();
        Predicate programCodePredicate = null;
        Predicate subPredicate = null;
        Predicate nullPredicate = null;
        subPredicates.add(builder.in(subRoot.get("businessUnit")).value(businessUnits));
        subPredicates.add(builder.equal(subRoot.get("loginid"), loginId));
        subquery.select(subRoot.get("programCode"))
                .where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])))
                .groupBy(subRoot.get("programCode"));
        if ("D".equals(programCodeAccess)) {
            subPredicate = builder.not(builder.in(root.get("programCode")).value(subquery));
            nullPredicate = builder.isNull(root.get("programCode"));
        } else if ("A".equals(programCodeAccess)) {
            subPredicate = builder.in(root.get("programCode")).value(subquery);
        }
        programCodePredicate = !isNull(nullPredicate) ? builder.or(subPredicate, nullPredicate) : subPredicate;
        return programCodePredicate;
    }

    public String getProgramCodeAccess(GBusinessUnit busUnit, String loginId) throws SQLException {
        AcIdsBum userBuInfo = businessUnitDAO.getAcIdsBumByBusinessUnitAndLoginId(busUnit.getBusinessUnit(), loginId, busUnit.getRevisedBy());
        if ( userBuInfo == null ) {
            return "";
        } else {
            return userBuInfo.getProgramCodeAccess();
        }
    }

}
