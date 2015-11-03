package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIdSecgrpRel;
import com.tiptech.tipqadatamodel.domain.AcSecurityGroup;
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
public class SecurityDAO {

    @Autowired
    private SessionFactory sessionFactory;

 public List<Correct> getSecurityGroups(String loginId, String businessUnit) {
        
        String sqlString =  "select aisr.*, asg.* "
                          + "from AC_ID_SECGRP_REL aisr, AC_SECURITY_GROUP asg " 
                          + "where (aisr.loginid = :LOGINID) "
                          + "  and (aisr.business_unit = :BUSINESS_UNIT) "
                          + "  and (aisr.SECURITY_GROUP = asg.SECURITY_GROUP) "
                          + "  and (aisr.BUSINESS_UNIT = asg.BUSINESS_UNIT) " 
                          + "  and (asg.R_STATUS = 'A')";
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sqlString);
        query.addEntity("aisr", AcIdSecgrpRel.class);
        query.addEntity("asg", AcSecurityGroup.class);
        query.setParameter("LOGINID", loginId);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        List securityGroups = query.list();
        return securityGroups;
    }

       public void setSessionFactory(SessionFactory sessionFactory) {
        this.sessionFactory = sessionFactory;
    }
}
