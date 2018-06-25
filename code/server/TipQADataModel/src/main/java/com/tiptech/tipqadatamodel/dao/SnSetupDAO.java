package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SnSetup;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository( value = "SnSetupDAO" )
@Transactional
public class SnSetupDAO extends BaseDAO{
    
    public SnSetup getSnSetup(String businessUnit) {
        StringBuilder sb = new StringBuilder(200);
        sb.append("SELECT * ");
        sb.append("from SN_SETUP  ");
        sb.append("where (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
        sb.append("and SNSETUP_SN = (select Max(SNSETUP_SN)  ");
        sb.append("        	      from SN_SETUP  ");
        sb.append("		     where BUSINESS_UNIT = :BUSINESS_UNIT) ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.addEntity(SnSetup.class);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        return (SnSetup) query.uniqueResult();
    }
}
