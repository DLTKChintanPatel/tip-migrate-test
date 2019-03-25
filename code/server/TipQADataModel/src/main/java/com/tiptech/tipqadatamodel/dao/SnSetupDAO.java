// LINT_TAG 126D77DAE8906D19185060840AC2C532468A7FDCA1BB91B4F48F61B8DFB12C14
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SnSetup;
import java.util.Date;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Property;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository( value = "SnSetupDAO" )
@Transactional
public class SnSetupDAO extends BaseDAO{
    
    public SnSetup getSnSetup(String businessUnit) {
//        StringBuilder sb = new StringBuilder(200);
//        sb.append("SELECT * ");
//        sb.append("from SN_SETUP  ");
//        sb.append("where (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
//        sb.append("and SNSETUP_SN = (select Max(SNSETUP_SN)  ");
//        sb.append("        	      from SN_SETUP  ");
//        sb.append("		     where BUSINESS_UNIT = :BUSINESS_UNIT) ");
        Session session = sessionFactory.getCurrentSession();
        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(SnSetup.class);
        Projection proj = Projections.max("snsetupSn");
        maxRevisionQuery.add(Restrictions.eq("businessUnit", businessUnit));
        maxRevisionQuery.setProjection(proj);

        Criteria cr = session.createCriteria(SnSetup.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Subqueries.propertyEq("snsetupSn", maxRevisionQuery));
        SnSetup result = (SnSetup) cr.uniqueResult();

        
//        SQLQuery query = session.createSQLQuery(sb.toString());
//        query.addEntity(SnSetup.class);
//        query.setParameter("BUSINESS_UNIT", businessUnit);
//        return (SnSetup) query.uniqueResult();
        return result;
    }
    
    public void saveSnSetup(SnSetup snSetup) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        
        try {  //This list should never be so big we need to commit in batches. 
            Date currentDate = dateUtils.getCurrentDBDate();
            snSetup.setRevisionDate(currentDate);
//            snSetup.setSnsetupSn(snSetup.getSnsetupSn() + 1); DDD: added in the service
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            session.save( snSetup );
            tx.commit();
//                session.flush();  //Hibernate doesn't connect to the pk generator so a flush after each save is needed.
            session.clear();
            session.close();
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
    public List<SnSetup> getSnSetupHistoryList(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnSetup.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.addOrder(Property.forName( "snsetupSn" ).desc());
        List<SnSetup> responseList = cr.list();
        return responseList;
    }
}
