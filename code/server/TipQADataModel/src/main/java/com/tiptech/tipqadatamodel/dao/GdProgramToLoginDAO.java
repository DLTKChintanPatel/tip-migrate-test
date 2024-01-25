// LINT_TAG 46E78EC6664E0F9C1E086B9DF58B8077D246E22EC5190962D6F144C972F29656
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GdProgramToLogin;
import com.tiptech.tipqadatamodel.dto.GdProgramToLoginDTO;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "GdProgramToLoginDAO")
@Transactional
public class GdProgramToLoginDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GdProgramToLoginDTO> getGdProgramToLoginList(String programCode, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT GD_PROGRAM_TO_LOGIN.GD_PROGRAM_TO_LOGIN_PK,");
        sql.append("        GD_PROGRAM_TO_LOGIN.PROGRAM_CODE,");
        sql.append("        GD_PROGRAM_TO_LOGIN.LOGINID,");
        sql.append("        GD_PROGRAM_TO_LOGIN.BUSINESS_UNIT,");
        sql.append("        GD_PROGRAM_TO_LOGIN.ORIG_BUSINESS_UNIT,");
        sql.append("        GD_PROGRAM_TO_LOGIN.WHO_MODIFIED,");
        sql.append("        GD_PROGRAM_TO_LOGIN.DATE_MODIFIED,");
        sql.append("        AC_IDS.FIRSTNAME,");
        sql.append("        AC_IDS.LASTNAME");
        sql.append("        FROM GD_PROGRAM_TO_LOGIN");
        sql.append("        LEFT JOIN AC_IDS ");
        sql.append("        ON GD_PROGRAM_TO_LOGIN.LOGINID = AC_IDS.LOGINID");
        sql.append("        WHERE GD_PROGRAM_TO_LOGIN.PROGRAM_CODE = :programCode");
        sql.append("        AND GD_PROGRAM_TO_LOGIN.BUSINESS_UNIT IN ( :businessUnitList )");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("programCode", programCode);
        query.setParameter("businessUnitList", businessUnitList);
        List<Object[]> queryResponse = query.list();
        List<GdProgramToLoginDTO> response = new ArrayList();
        queryResponse.stream().map((element) -> new GdProgramToLoginDTO(element)).forEachOrdered((gdProgramToLoginDTO) -> {
            response.add(gdProgramToLoginDTO);
        });
        
        return response;
    }
    
    public GdProgramToLogin getGdProgramToLogin(String programCode, String loginid, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "programCode", programCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginid));
        GdProgramToLogin response = querySingle(GdProgramToLogin.class, conditions);
        return response;
    }
}
