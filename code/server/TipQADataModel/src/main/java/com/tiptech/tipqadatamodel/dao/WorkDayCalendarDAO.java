package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkDays;
import com.tiptech.tipqadatamodel.util.DateUtils;

import java.util.ArrayList;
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
public class WorkDayCalendarDAO extends BaseDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GWorkDays> getWorkDayCalendarDates(Session session, Date startDate, int offset, String businessUnit) {
        if(session == null){
            session = sessionFactory.getCurrentSession();
        }
       
        Date truncatedStartDate = DateUtils.truncate(startDate);
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "workDay", "T"));

        if (offset > 0) {
            conditions.add(new QueryCondition(ConditionType.GT, "calendarDate", truncatedStartDate));
            orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "calendarDate"));
        } else {
            conditions.add(new QueryCondition(ConditionType.LT, "calendarDate", truncatedStartDate));
            orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "calendarDate"));
        }
        
        return queryList(GWorkDays.class, conditions, orders, session, Math.abs(offset));
    }    
    
}
