package com.tiptech.tipqadatamodel.dao;

import java.util.Date;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class UtilDAO extends BaseDAO {

    public Date getDBCurrentDate() {
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" select current_date ");
        sql.append(" from ac_ids a ");
        sql.append(" where a.ac_ids_pk = ( ");
        sql.append("    select max(b.ac_ids_pk) ");
        sql.append("    from ac_ids b) ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        Date currentDate = (Date)query.uniqueResult();
        return currentDate;
    }
}
