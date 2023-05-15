// LINT_TAG 2F2C61C183FD153B9322ADACD67CEB88A073335360F14A3A23CAF2145B902E4E

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkDays;
import com.tiptech.tipqadatamodel.util.DateUtils;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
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

    final static Logger logger = LogManager.getLogger(GWorkDaysDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    public List<GWorkDays> getdueDates(Date date, Integer escNotifyNew, String businessUnit) {
        char ch = 'T';
        String value = Character.toString(ch);
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "workDay", value));
        if(escNotifyNew < 0) {
            conditions.add(new QueryCondition(ConditionType.LT, "calendarDate", date));
            orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "calendarDate"));
        } else {
            conditions.add(new QueryCondition(ConditionType.GT, "calendarDate", date));
            orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "calendarDate"));
        }

        List<GWorkDays> dueDates = queryList(GWorkDays.class, conditions, orders, Math.abs(escNotifyNew));
        return dueDates;
    }

    public long getNoOfWorkDays(Date startDate, Date endDate, String businessUnit) {
        if(startDate == null || endDate == null) {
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
        NativeQuery  query = session.createNativeQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("START_DATE", sDate);
        query.setParameter("END_DATE", eDate);
        Object result = (Number)query.uniqueResult();
        long count = Long.parseLong(result.toString());

        if(count == 0) {
            /* if there are no dates in the calendar, get only business days
             * (monday to friday) if eDate is before sDate, it return negative
             */
            count = DateUtils.businessDaysBetweenDates(sDate, eDate);
        } else {
            if(eDate.before(sDate)) {
                count = -1 * count;
                /* early as negative number */
            }
        }
        return count;
    }

    /**
     * This method returns the total number of work hours on a given date in a
     * business unit.
     *
     * @param dateWithoutTime
     * @param dayOfWeek
     * @param businessUnit
     * @return total hours on a work day or 0 if the day is not a work day.
     */
    public int checkWorkDayAndGetGAgeHoursForDate(Date dateWithoutTime, int dayOfWeek, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return checkWorkDayAndGetGAgeHoursForDate(session, dateWithoutTime, dayOfWeek, businessUnit);
    }
    
    public int checkWorkDayAndGetGAgeHoursForDate(Session session, Date dateWithoutTime, int dayOfWeek, String businessUnit) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT HRS ");
        sb.append(" FROM G_AGE_HOURS GAH, G_WORK_DAYS GWD ");
        sb.append(" WHERE ");
        sb.append(" GWD.WORK_DAY = 'T' ");
        sb.append(" AND GWD.CALENDAR_DATE = :DATEVALUE ");
        sb.append(" AND GWD.BUSINESS_UNIT = :BUSINESS_UNIT ");
        sb.append(" AND GWD.BUSINESS_UNIT = GAH.BUSINESS_UNIT ");
        sb.append(" AND GAH.DOW = :DAYOFWEEK ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("DATEVALUE", dateWithoutTime);
        query.setParameter("DAYOFWEEK", dayOfWeek);

        Object result = query.uniqueResult();
        int totalWorkingHoursForTheDay = 0;
        if(result != null) {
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
     * @return total hours within the given array of hours or 0 if the day is
     * not a work day
     */
    public int getNumberOfWorkHoursInAWorkDay(
            Date dateWithoutTime,
            int dayofWeek,
            String businessUnit,
            Object[] workHoursToCheck) {
        Session session = sessionFactory.getCurrentSession();
        return getNumberOfWorkHoursInAWorkDay(session, dateWithoutTime, dayofWeek, businessUnit, workHoursToCheck);
    }
    
    public int getNumberOfWorkHoursInAWorkDay(
            Session session,
            Date dateWithoutTime,
            int dayofWeek,
            String businessUnit,
            Object[] workHoursToCheck) {

        int workingHours = 0;
        if(workHoursToCheck != null && workHoursToCheck.length > 0) {
            StringBuilder sb = new StringBuilder(1024);
            sb.append(" SELECT ( \n");
            for(int i = 0; i < workHoursToCheck.length; i++) {
                if(i != 0) {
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

            NativeQuery query = session.createNativeQuery(sb.toString());
            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("DATEVALUE", dateWithoutTime);
            query.setParameter("DAYOFWEEK", dayofWeek);

            Object result = query.uniqueResult();
            if(result != null) {
                workingHours = Integer.parseInt(result.toString());
            }
        }

        return workingHours;
    }

    public List<GWorkDays> getWorkDaysList(Session session, String busUnit, Date from, Date to) {
        StringBuilder sql = new StringBuilder(512);

        sql.append("SELECT * FROM G_WORK_DAYS \n");
        sql.append("WHERE BUSINESS_UNIT = :busUnit \n");

        if(from != null) {
            sql.append("AND CALENDAR_DATE >= :from \n");
        }
        if(to != null) {
            sql.append("AND CALENDAR_DATE < :to \n");
        }

        logger.debug(sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GWorkDays.class);
        query.setParameter("busUnit", busUnit);
        if(from != null) {
            query.setParameter("from", from);
        }
        if(to != null) {
            query.setParameter("to", dateUtils.addDay(to, 1));
        }

        List<GWorkDays> result = query.list();
        if(result == null) {
            result = new ArrayList<>();
        }
        return result;
    }

    public boolean deleteWorkDay(Session session, long pk) {
        String sql = "DELETE FROM G_WORK_DAYS WHERE G_WORK_DAYS_PK = :pk ";

        NativeQuery query = session.createNativeQuery(sql);
        query.addEntity(GWorkDays.class);
        query.setParameter("pk", pk);
        int res = query.executeUpdate();
        if(res > 0) {
            return true;
        }
        return false;
    }

    public boolean deleteWorkDay(Session session, String bu, Date calDate) {
        String sql = "DELETE FROM G_WORK_DAYS WHERE BUSINESS_UNIT = :bu AND CALENDAR_DATE = :calDate ";

        NativeQuery query = session.createNativeQuery(sql);
        query.addEntity(GWorkDays.class);
        query.setParameter("bu", bu);
        query.setParameter("calDate", calDate);
        int res = query.executeUpdate();
        if(res > 0) {
            return true;
        }
        return false;
    }

    public boolean saveWorkDay(Session session, long pk, String wd) {
        String sql = "UPDATE G_WORK_DAYS SET WORK_DAY = :wd WHERE G_WORK_DAYS_PK = :pk ";

        NativeQuery query = session.createNativeQuery(sql);
        query.addEntity(GWorkDays.class);
        query.setParameter("wd", wd);
        query.setParameter("pk", pk);
        int res = query.executeUpdate();
        if(res > 0) {
            return true;
        }
        return false;
    }
    
    public GWorkDays getGWorkDays(Session session, String bu, Date calDate) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GWorkDays> criteria = builder.createQuery(GWorkDays.class);
        Root<GWorkDays> root = criteria.from(GWorkDays.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), bu));
        predicates.add(builder.equal(root.get("calendarDate"), calDate));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        List<GWorkDays> list = session.createQuery(criteria).getResultList();
        if(list.isEmpty()) {
            return null;
        }
        return list.get(0);
    }
    
    public void saveWorkDays(Session session, GWorkDays rec) {
        session.saveOrUpdate(rec);
    }


    public int checkCurrentHourInWorkDay(Date dateWithoutTime, int dayofWeek, String businessUnit, int hourOftheDayIndicator) {

        Session session = sessionFactory.getCurrentSession();
        int workingHours = 0;

            StringBuilder sb = new StringBuilder(1024);
            sb.append(" SELECT ( \n");

                sb.append(" (CASE WHEN H");
                sb.append(++hourOftheDayIndicator);
                sb.append(" = 'T' THEN 1 ELSE 0 END)");


            sb.append("\n ) AS SUM_OF_WORK_HOURS ");
            sb.append(" FROM G_AGE_HOURS GAH, G_WORK_DAYS GWD ");
            sb.append("\n WHERE ");
            sb.append(" GWD.WORK_DAY = 'T' ");
            sb.append(" AND GWD.CALENDAR_DATE = :DATEVALUE ");
            sb.append(" AND GWD.BUSINESS_UNIT = :BUSINESS_UNIT ");
            sb.append(" AND GWD.BUSINESS_UNIT = GAH.BUSINESS_UNIT ");
            sb.append(" AND GAH.DOW = :DAYOFWEEK ");

            NativeQuery query = session.createNativeQuery(sb.toString());
            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("DATEVALUE", dateWithoutTime);
            query.setParameter("DAYOFWEEK", dayofWeek);
            
            Object result = query.uniqueResult();
            if(result != null) {
                workingHours = Integer.parseInt(result.toString());
            }


        return workingHours;

    }
}
