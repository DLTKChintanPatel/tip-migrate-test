// LINT_TAG 2275E184DEBF5DC87A30F3A6E52D99A938D58889EEA3D731274386167B2389FA
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.UserSkillLevelAccessInfo;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

/**
 *
 * @author Paul
 */
@Repository(value = "GtCriteriaDAO")
@Transactional
public class GtCriteriaDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(GtCriteriaDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private DateUtils dateUtils;

    public List<UserSkillLevelAccessInfo> getGtRequiredSkillLevelList(String critCode, Long gtCalResultPk, List<String> businessUnits, String loginId) throws SQLException {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT GT_CAL_RESULT.SKILL_LEVEL, \n" +
                        "  G_INSP_SKILL_LEVEL.SKILL_DESC, \n" +
                        "  G_SKILLS_TO_EMP.DATE_SKILL_OBTAINED, \n" +
                        "  G_SKILLS_TO_EMP.DATE_SKILL_EXPIRES, \n" +
                        "  G_SKILLS_TO_EMP.DATE_EXTENDED \n" +
            "FROM GT_CAL_RESULT \n" +
            "LEFT JOIN G_SKILLS_TO_EMP \n" +
            "ON GT_CAL_RESULT.SKILL_LEVEL    = G_SKILLS_TO_EMP.SKILL_LEVEL \n" +
            "AND GT_CAL_RESULT.BUSINESS_UNIT = G_SKILLS_TO_EMP.BUSINESS_UNIT \n" +
            "AND G_SKILLS_TO_EMP.R_STATUS  = 'A' "+
            "AND G_SKILLS_TO_EMP.LOGINID            = :loginId \n" +
            "LEFT JOIN G_INSP_SKILL_LEVEL \n" +
            "ON GT_CAL_RESULT.SKILL_LEVEL      = G_INSP_SKILL_LEVEL.SKILL_LEVEL \n" +
            "AND GT_CAL_RESULT.BUSINESS_UNIT   = G_INSP_SKILL_LEVEL.BUSINESS_UNIT \n" +
            "WHERE GT_CAL_RESULT.BUSINESS_UNIT IN (:businessUnit) \n" +
            "AND GT_CAL_RESULT.GT_CAL_RESULT_PK = :gtCalResultPk \n" +
            "AND GT_CAL_RESULT.SKILL_LEVEL IS NOT NULL \n ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("            AND GT_CAL_RESULT.SKILL_LEVEL <> '' \n ");
        }
        sql.append(" AND GT_CAL_RESULT.CRIT_CODE  = :critCode ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnit", businessUnits);
        query.setParameter("critCode", critCode);
        query.setParameter("gtCalResultPk", gtCalResultPk);
        query.setParameter("loginId", loginId);
        List<Object[]> queryResult = query.list(); 
        Date today =  dateUtils.getCurrentUTCDate();
        List<UserSkillLevelAccessInfo> response = new ArrayList<>();
        for(Object[] element : queryResult){
            UserSkillLevelAccessInfo record = new UserSkillLevelAccessInfo(element, today);
            response.add(record);
        }
        return response;
    }
}
