
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.GWorkDays;
import java.util.Date;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Anand
 */

@Repository(value = "GWorkDaysDAO")
@Transactional
public class GWorkDaysDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
     public List<GWorkDays> getdueDates(Date currentDBDate, Integer escNotifyNew, String businessUnit){
        char ch = 'T';
        String value = Character.toString(ch);
        Session session = sessionFactory.getCurrentSession();
        Criteria dt = session.createCriteria(com.tiptech.tipqadatamodel.domain.GWorkDays.class);
        dt.add(Restrictions.eq("businessUnit", businessUnit));
        dt.add(Restrictions.eq("workDay", value));
        if(escNotifyNew < 0){
            dt.add(Restrictions.lt("calendarDate", currentDBDate));
            dt.addOrder(Order.desc("calendarDate"));
            dt.setMaxResults(Math.abs(escNotifyNew));
        }else{
            dt.add(Restrictions.gt("calendarDate", currentDBDate));
            dt.addOrder(Order.asc("calendarDate"));
            dt.setMaxResults(escNotifyNew);
        }
        List <GWorkDays> dueDates =  dt.list();
        return dueDates;
     }
 
}
