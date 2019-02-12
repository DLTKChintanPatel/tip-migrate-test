// LINT_TAG 8DF00A6A46C0885633EF427148438276EC0D8E7E0C79A2B16C95020F8862C618

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkDays;
import com.tiptech.tipqadatamodel.util.DateUtils;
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
public class GWorkDaysDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
     public List<GWorkDays> getdueDates(Date date, Integer escNotifyNew, String businessUnit){
        char ch = 'T';
        String value = Character.toString(ch);
        Session session = sessionFactory.getCurrentSession();
        Criteria dt = session.createCriteria(GWorkDays.class);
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
       if (startDate == null || endDate == null) {
            return 0L;
       }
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
    
    /**
     * This method returns the total number of work hours on a given date in a business unit.
     * 
     * @param dateWithoutTime
     * @param dayOfWeek
     * @param businessUnit
     * @return total hours on a work day or 0 if the day is not a work day.
     */
    public int checkWorkDayAndGetGAgeHoursForDate(Date dateWithoutTime, int dayOfWeek, String businessUnit) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT HRS ");
        sb.append(" FROM G_AGE_HOURS GAH, G_WORK_DAYS GWD ");
        sb.append(" WHERE ");
        sb.append(" GWD.WORK_DAY = 'T' ");
        sb.append(" AND GWD.CALENDAR_DATE = :DATEVALUE ");
        sb.append(" AND GWD.BUSINESS_UNIT = :BUSINESS_UNIT ");
        sb.append(" AND GWD.BUSINESS_UNIT = GAH.BUSINESS_UNIT ");
        sb.append(" AND GAH.DOW = :DAYOFWEEK ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("DATEVALUE", dateWithoutTime);
        query.setParameter("DAYOFWEEK", dayOfWeek);

        Object result = query.uniqueResult();
        int totalWorkingHoursForTheDay = 0;
        if (result != null) {
            totalWorkingHoursForTheDay = Integer.parseInt(result.toString());
        }
        return totalWorkingHoursForTheDay;
    }

    /**
     * This method determines the number of work hours within a given hour range
     * on a given day.
     * 
     * @param dateWithoutTime
     * @param dayOfWeek
     * @param businessUnit
     * @param workHoursToCheck
     * @return total hours within the given array of hours or 0 if the day is not a work day
     */
    public int getNumberOfWorkHoursInAWorkDay(
            Date dateWithoutTime,
            int dayofWeek,
            String businessUnit,
            Object[] workHoursToCheck) {

        int workingHours = 0;
        if (workHoursToCheck != null && workHoursToCheck.length > 0) {
            StringBuilder sb = new StringBuilder(1024);
            sb.append(" SELECT ( \n");
            for (int i = 0; i < workHoursToCheck.length; i++) {
                if (i != 0) {
                    sb.append(" + ");
                }
                sb.append(" (CASE WHEN ");
                sb.append(workHoursToCheck[i]);
                sb.append(" = 'T' THEN 1 ELSE 0 END)");
            }

            sb.append("\n ) AS SUM_OF_WORK_HOURS ");
            sb.append(" FROM G_AGE_HOURS GAH, G_WORK_DAYS GWD ");
            sb.append("\n WHERE ");
            sb.append(" GWD.WORK_DAY = 'T' ");
            sb.append(" AND GWD.CALENDAR_DATE = :DATEVALUE ");
            sb.append(" AND GWD.BUSINESS_UNIT = :BUSINESS_UNIT ");
            sb.append(" AND GWD.BUSINESS_UNIT = GAH.BUSINESS_UNIT ");
            sb.append(" AND GAH.DOW = :DAYOFWEEK ");

            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sb.toString());
            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("DATEVALUE", dateWithoutTime);
            query.setParameter("DAYOFWEEK", dayofWeek);

            Object result = query.uniqueResult();
            if (result != null) {
                workingHours = Integer.parseInt(result.toString());
            }
        }

        return workingHours;
    }
    
}
