//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.FindApprGrpResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindPersonResponseDTO;
import java.util.List;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class FindPersonOrApprGrpDAO extends BaseDAO{

    public List<FindPersonResponseDTO> getPersons() throws Exception{
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT DISTINCT AC.LOGINID, AC.FIRSTNAME, AC.LASTNAME, AC.PHONE, AC.EMAIL, AB.DEPT_NUM \n");
        sql.append("FROM AC_IDS AC, AC_IDS_BUM AB LEFT JOIN G_DEPARTMENTS GD \n");
        sql.append("ON (AB.DEPT_NUM = GD.DEPT_NUMBER) \n");
        sql.append("AND (AB.BUSINESS_UNIT = GD.BUSINESS_UNIT) \n");
        sql.append("WHERE (AB.LOGINID = AC.LOGINID) \n");
        sql.append("AND (AC.LOGINID IS NOT NULL) \n");
        sql.append("AND (AB.ALLOW_BU_ACCESS='T') \n");
        sql.append("AND (AC.R_STATUS='A') \n");
        sql.append("AND (AB.BUSINESS_UNIT = :businessUnit) \n");
        return null;
    }
    
    public List<FindApprGrpResponseDTO> getApprovals() throws Exception{
        StringBuilder sql = new StringBuilder(2048);
        return null;
    }
}
