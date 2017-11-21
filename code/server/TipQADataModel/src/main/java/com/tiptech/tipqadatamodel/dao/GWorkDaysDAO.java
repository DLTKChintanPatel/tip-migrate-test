
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.GWorkDays;
import com.tiptech.tipqadatamodel.util.DateUtils;
import java.math.BigDecimal;
import java.util.Date;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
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
    
     public List<GWorkDays> getdueDates(Date date, Integer escNotifyNew, String businessUnit){
        char ch = 'T';
        String value = Character.toString(ch);
        Session session = sessionFactory.getCurrentSession();
        Criteria dt = session.createCriteria(com.tiptech.tipqadatamodel.domain.GWorkDays.class);
        dt.add(Restrictions.eq("businessUnit", businessUnit));
        dt.add(Restrictions.eq("workDay", value));
        if(escNotifyNew < 0){
            dt.add(Restrictions.lt("calendarDate", date));
            dt.addOrder(Order.desc("calendarDate"));
            dt.setMaxResults(Math.abs(escNotifyNew));
        }else{
            dt.add(Restrictions.gt("calendarDate", date));
            dt.addOrder(Order.asc("calendarDate"));
            dt.setMaxResults(escNotifyNew);
        }
        List <GWorkDays> dueDates =  dt.list();
        return dueDates;
     }
 
    public long getNoOfWorkDays(Date startDate, Date endDate, String businessUnit){
       if (startDate == null || endDate == null)
            return 0L;

        Date sDate = DateUtils.truncate(startDate);
        Date eDate = DateUtils.truncate(endDate);
        StringBuilder sb = new StringBuilder(1024);
        String lgRelation = " and (CALENDAR_DATE %s :START_DATE) ";  //< or >
        String lgEqRelation = " and (CALENDAR_DATE %s :END_DATE) ";  //>= or <=

        sb.append("select count(*) ");
        sb.append("from G_WORK_DAYS ");
        sb.append("where (WORK_DAY = 'T') ");
        sb.append(" and (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
        sb.append(String.format(lgRelation, eDate.before(sDate) ? "<" : ">"));
        sb.append(String.format(lgEqRelation, eDate.before(sDate) ? ">=" : "<="));

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("START_DATE", sDate);
        query.setParameter("END_DATE", eDate);
        Object result = (Number)query.uniqueResult();
        long count = Long.parseLong(result.toString());
        
        if (count == 0) {
            /* if there are no dates in the calendar, get only business days (monday to friday)
                if eDate is before sDate, it return negative
            */
            count = DateUtils.businessDaysBetweenDates(sDate, eDate);
        }    
        else {
            if (eDate.before(sDate)) {
                count = -1 * count;  /* early as negative number */
            }
        }
        return count;
    }
 
}
