package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkDays;
import com.tiptech.tipqadatamodel.util.DateUtils;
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

@Repository(value = "WorkDayCalendarDAO")
@Transactional
public class WorkDayCalendarDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GWorkDays> getWorkDayCalendarDates(Session session, Date startDate, int offset, String businessUnit) {
        if(session == null){
            session = sessionFactory.getCurrentSession();
        }
       
        Date truncatedStartDate = DateUtils.truncate(startDate);
        Criteria cr = session.createCriteria(GWorkDays.class);
        
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("workDay", "T"));
        if (offset > 0) {
            cr.add(Restrictions.gt("calendarDate", truncatedStartDate));
            cr.addOrder(Order.asc("calendarDate"));
            cr.setMaxResults(offset);
        } else {           
            cr.add(Restrictions.lt("calendarDate", truncatedStartDate));
            cr.addOrder(Order.desc("calendarDate"));
            cr.setMaxResults(Math.abs(offset));
        }
        
        return (List<GWorkDays>) cr.list();
    }    
    
}
