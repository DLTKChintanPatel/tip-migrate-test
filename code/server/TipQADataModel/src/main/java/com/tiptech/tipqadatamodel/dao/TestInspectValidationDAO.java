//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqadatamodel.dao;

import java.math.BigDecimal;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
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
        sql.append("and (SERIALNUM = :serialnum) \n");
        sql.append("and (DESIGNATE = :refDesig) \n");
        sql.append("and (BUSINESS_UNIT = :businessUnit) \n");
        sql.append("and (DEFECTNUM <> '0') \n");
        sql.append("UNION ALL \n");
        sql.append("select count(*) as DEFECT_COUNT from INT_SN_TRANS_TMP \n");
        sql.append("where (PART_NUMBER = :partNumber) \n");
        sql.append("and (SERIALNUM = :serialnum) \n");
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
            response = ((BigDecimal)queryResponse.get(1)).longValueExact() + ((BigDecimal)queryResponse.get(0)).longValueExact();
        }
        
        return response;
    }

    public Boolean countDefectIfExecssiveDelidding(String defectCode, String businessUnit, String masterBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(256);
        
        sql.append("select * from G_DEFECT_CODES \n");
        sql.append("where (DEFECT_CODE = :defectCode) \n");
        sql.append("and (BUSINESS_UNIT in (:businessUnit, :masterBusinessUnit)) \n");
        sql.append("and (APPLIES_TO_SN = 'T') \n");
        sql.append("and (USE_FOR_EXCESSIVE_DELIDDING = 'T') \n");
        sql.append("and (R_STATUS = 'A') \n");
        
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("defectCode", defectCode);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBusinessUnit);
        
        return !query.list().isEmpty();
    }

    public Long getDeliddingDefectCount(String partNumber, String serialnum, String refDesig, String businessUnit, String masterBusinessUnit){
        Long response = null;
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(256);
        
        sql.append("select count(*) as DEFECT_COUNT from SN_TRANS_HIST \n");
        sql.append("where (PART_NUMBER = :partNumber) \n");
        sql.append("and (SERIALNUM = :serialnum) \n");
        sql.append("and (DESIGNATE = :refDesig) \n");
        sql.append("and (BUSINESS_UNIT = :businessUnit) \n");
        sql.append("and (DEFECTNUM <> '0') \n");
        sql.append("and DEFECTNUM in ( \n");
        sql.append("  select DEFECT_CODE from G_DEFECT_CODES \n");
        sql.append("  where (BUSINESS_UNIT in (:businessUnit, :masterBusinessUnit)) \n");
        sql.append("  and (USE_FOR_EXCESSIVE_DELIDDING = 'T') \n");
        sql.append("  and (APPLIES_TO_SN = 'T') \n");
        sql.append("  and (R_STATUS = 'A')) \n");
        sql.append("UNION ALL \n");
        sql.append("select count(*) as DEFECT_COUNT from INT_SN_TRANS_TMP \n");
        sql.append("where (PART_NUMBER = :partNumber) \n");
        sql.append("and (SERIALNUM = :serialnum) \n");
        sql.append("and (DESIGNATE = :refDesig) \n");
        sql.append("and (BUSINESS_UNIT = :businessUnit) \n");
        sql.append("and (DEFECTNUM <> '0') \n");
        sql.append("and DEFECTNUM in ( \n");
        sql.append("  select DEFECT_CODE from G_DEFECT_CODES \n");
        sql.append("  where (BUSINESS_UNIT in (:businessUnit, :masterBusinessUnit)) \n");
        sql.append("  and (USE_FOR_EXCESSIVE_DELIDDING = 'T') \n");
        sql.append("  and (APPLIES_TO_SN = 'T') \n");
        sql.append("  and (R_STATUS = 'A')) \n");
        
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("partNumber", partNumber);
        query.setParameter("serialnum", serialnum);
        query.setParameter("refDesig", refDesig);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBusinessUnit);
        List queryResponse = query.list();
        
        if (queryResponse.size() == 2){
            response = ((BigDecimal)queryResponse.get(1)).longValueExact() + ((BigDecimal)queryResponse.get(0)).longValueExact();
        }
        
        return response;
    }

    public Boolean countDefectIfExecssiveRework(String defectCode, String businessUnit, String masterBusinessUnit){
        StringBuilder sql = new StringBuilder(256);
        sql.append("select * from G_DEFECT_CODES");
        sql.append("where (DEFECT_CODE = :defectCode)");
        sql.append("and (BUSINESS_UNIT in (:businessUnit, :masterBusinessUnit))");
        sql.append("and (APPLIES_TO_SN = \"T\")");
        sql.append("and (USE_FOR_EXCESSIVE_REWORK = \"T\")");
        sql.append("and (R_STATUS = \"A\");");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("defectCode", defectCode);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBusinessUnit);
        return !query.list().isEmpty();
    }

    public Long getReworkDefectCount(String partNumber, String serialnum, String refDesig, String businessUnit, String masterBusinessUnit){
        Long defectCount = 0L;
        StringBuilder sql = new StringBuilder(256);
        sql.append("select count(*) as DEFECT_COUNT from SN_TRANS_HIST");
        sql.append("where (PART_NUMBER = :partNumber)");
        sql.append("and (SERIALNUM = :serialNum)");
        sql.append("and (DESIGNATE = :refDesig)");
        sql.append("and (BUSINESS_UNIT = :businessUnit)");
        sql.append("and (DEFECTNUM <> '0')");
        sql.append("and DEFECTNUM in (select DEFECT_CODE from G_DEFECT_CODES where (BUSINESS_UNIT in (:businessUnit, :masterBusinessUnit))");
        sql.append("and (USE_FOR_EXCESSIVE_REWORK = \"T\") and (APPLIES_TO_SN = \"T\") and (R_STATUS = \"A\"))");
        sql.append("UNION ALL");
        sql.append("select count(*) as DEFECT_COUNT from INT_SN_TRANS_TMP");
        sql.append("where (PART_NUMBER = :partNumber)");
        sql.append("and (SERIALNUM = :serialNum)");
        sql.append("and (DESIGNATE = :refDesig)");
        sql.append("and (BUSINESS_UNIT = :businessUnit)");
        sql.append("and (DEFECTNUM <> '0')");
        sql.append("and DEFECTNUM in (select DEFECT_CODE from G_DEFECT_CODES where (BUSINESS_UNIT in (:businessUnit, :masterBusinessUnit))");
        sql.append("and (USE_FOR_EXCESSIVE_REWORK = \"T\") and (APPLIES_TO_SN = \"T\") and (R_STATUS = \"A\"))");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("partNumber", partNumber);
        query.setParameter("serialNum", serialnum);
        query.setParameter("refDesig", refDesig);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBusinessUnit);
        List<Object[]> result = query.list();
        for(Object[] record : result){
            defectCount += (int) record[0];
        }
        return defectCount;
    }
}
