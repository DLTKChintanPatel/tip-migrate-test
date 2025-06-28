// LINT_TAG 6153BBF1D2874FB5AB41CE70ED155DEBF876F3C83AE7945C67CA878C7E44C367

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GdProjectToLogin;
import com.tiptech.tipqadatamodel.dto.GdProjectToLoginDTO;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository("GdProjectToLoginDAO")
@Transactional
public class GdProjectToLoginDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GdProjectToLoginDTO> getGdProjectToLoginList(String project, List<String> businessUnitList){
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT GD_PROJECT_TO_LOGIN.GD_PROJECT_TO_LOGIN_PK,");
        sql.append("        GD_PROJECT_TO_LOGIN.PROJECT,");
        sql.append("        GD_PROJECT_TO_LOGIN.LOGINID,");
        sql.append("        GD_PROJECT_TO_LOGIN.BUSINESS_UNIT,");
        sql.append("        GD_PROJECT_TO_LOGIN.ORIG_BUSINESS_UNIT,");
        sql.append("        GD_PROJECT_TO_LOGIN.WHO_MODIFIED,");
        sql.append("        GD_PROJECT_TO_LOGIN.DATE_MODIFIED,");
        sql.append("        AC_IDS.FIRSTNAME,");
        sql.append("        AC_IDS.LASTNAME");
        sql.append("        FROM GD_PROJECT_TO_LOGIN");
        sql.append("        LEFT JOIN AC_IDS ");
        sql.append("        ON GD_PROJECT_TO_LOGIN.LOGINID = AC_IDS.LOGINID");
        sql.append("        WHERE GD_PROJECT_TO_LOGIN.PROJECT = :project");
        sql.append("        AND GD_PROJECT_TO_LOGIN.BUSINESS_UNIT IN ( :businessUnitList )");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("project", project);
        query.setParameter("businessUnitList", businessUnitList);
        List<Object[]> queryResponse = query.list();
        List<GdProjectToLoginDTO> response = new ArrayList();
        queryResponse.stream().map((element) -> new GdProjectToLoginDTO(element)).forEachOrdered((gdProjectToLoginDTO) -> {
            response.add(gdProjectToLoginDTO);
        });
        
        return response;
    }
    
    public GdProjectToLogin getGdProjectToLogin(String project, String loginid, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "project", project));
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginid));
        GdProjectToLogin response = querySingle(GdProjectToLogin.class, conditions);
        return response;
    }
}
