package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.Correct;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class ReceivingCorrectiveActionDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<Correct> getReceivingCorrectiveActions(String businessUnit) {
        //TODO: Fix query, currently using '*' in place of specified select.
        String sqlString =  "SELECT * " +//DISTINCT CORRECT.CANUMBER, CORRECT.CA_TYPE, CORRECT.CA_PN, CORRECT.CA_DATE_CREAT, CORRECT.PROCESS_DATE_CLS, CORRECT.CA_STATUS, CORRECT.CA_PROGRAMCODE,  CORRECT.CA_SUMMARY, CORRECT.BUSINESS_UNIT, CORRECT.CA_LOCATION, CORRECT.SITE_CODE, NVL(CORRECT.CA_EXTENSION, CORRECT.CA_DATE_REQ) as CA_DATE_REQ \n" +
                            "FROM CORRECT, CALINE_CA_CO, CA_TYPE_HIST\n" +
                            "WHERE (CORRECT.CA_TYPE=CA_TYPE_HIST.TYPE (+)) \n" +
                            "AND  (CORRECT.TYPE_REV=CA_TYPE_HIST.TYPE_REV (+)) \n" +
                            "AND (CORRECT.BUSINESS_UNIT=CA_TYPE_HIST.BUSINESS_UNIT (+)) \n" +
                            "AND (CORRECT.CASN=CALINE_CA_CO.CASN (+)) \n" +
                            "AND (CORRECT.BUSINESS_UNIT=CALINE_CA_CO.BUSINESS_UNIT(+)) \n" +
                            "AND (CORRECT.BUSINESS_UNIT = :BUSINESS_UNIT)";
        
        Session session = sessionFactory.openSession();
        SQLQuery query = session.createSQLQuery(sqlString);
        query.addEntity(Correct.class);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        List correctiveActions = query.list();
        return correctiveActions;
    }

    public void setSessionFactory(SessionFactory sessionFactory) {
        this.sessionFactory = sessionFactory;
    }
}
