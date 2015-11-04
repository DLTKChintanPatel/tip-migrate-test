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
public class ReceivingNonconformanceDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<Correct> getReceivingNonconformances(String businessUnit) {
        try {
            String sqlString = "";
            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sqlString);
            query.addEntity(Correct.class);
            List correctiveActions = query.list();
            return correctiveActions;
        }
        catch (Exception e){
            throw e;
        }
    }

    public void setSessionFactory(SessionFactory sessionFactory) {
        this.sessionFactory = sessionFactory;
    }
}