//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqadatamodel.dao;

import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class TestInspectValidationDAO {

    final static Logger logger = LogManager.getLogger(TestInspectValidationDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public Long getKClassDefectCount(String partNumber, String serialnum, String refDesig, String businessUnit) {
        Long response = null;
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(256);
        
        sql.append("select count(*) as DEFECT_COUNT from SN_TRANS_HIST \n");
        sql.append("where (PART_NUMBER = :partNumber) \n");
        sql.append("and (SERIALNUM = :serialNum) \n");
        sql.append("and (DESIGNATE = :refDesig) \n");
        sql.append("and (BUSINESS_UNIT = :businessUnit) \n");
        sql.append("and (DEFECTNUM <> '0') \n");
        sql.append("UNION ALL \n");
        sql.append("select count(*) as DEFECT_COUNT from INT_SN_TRANS_TMP \n");
        sql.append("where (PART_NUMBER = :partNumber) \n");
        sql.append("and (SERIALNUM = :serialNum) \n");
        sql.append("and (DESIGNATE = :refDesig) \n");
        sql.append("and (BUSINESS_UNIT = :businessUnit) \n");
        sql.append("and (DEFECTNUM <> '0') \n");
        
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("partNumber", partNumber);
        query.setParameter("serialnum", serialnum);
        query.setParameter("refDesig", refDesig);
        query.setParameter("businessUnit", businessUnit);
        List queryResponse = query.list();
        
        if (queryResponse.size() == 2){
            response = (Long)queryResponse.get(0) + (Long)queryResponse.get(1);
        }
        
        return response;
    }

    public Boolean countDefectIfExecssiveDelidding(String defectCode, String businessUnit, String masterBusinessUnit) {
        return null; //placeholder.
    }

     public Long getDeliddingDefectCount(String partNumber, String serialnum, String refDesig, String businessUnit, String masterBusinessUnit) {
        return null; //placeholder.
     }

     public Boolean countDefectIfExecssiveRework(String defectCode, String businessUnit, String masterBusinessUnit) {
        return null; //placeholder.
     }

    public Long getReworkDefectCount(String partNumber, String serialnum, String refDesig, String businessUnit, String masterBusinessUnit) {
        return null; //placeholder.
    }
}
