/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.QField;
import com.tiptech.tipqadatamodel.domain.QOpGroup;
import com.tiptech.tipqadatamodel.domain.QOperation;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Paul
 */
@Repository(value = "QueryDAO")
@Transactional
public class QueryDAO {
    
    final static Logger logger = LogManager.getLogger(QueryDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    static Map<String, List<QField>> fieldMap = new ConcurrentHashMap<>();
    static Map<String, List<QOperation>> opMap = new ConcurrentHashMap<>();
    static Map<String, QOpGroup> groupMap = new ConcurrentHashMap<>();
    
    public List<QField> getQueryFields(String queryType, Set<String> needed) throws Exception {
        List<QField> response = QueryDAO.fieldMap.get(queryType);
        if ( response == null ) {
            StringBuffer sb = new StringBuffer(1024);
            sb.append("SELECT Q_FIELD.ID, \n");
            sb.append("Q_FIELD.DISPLAY_KEY, \n");
            sb.append("Q_FIELD.GROUPING_KEY, \n");
            sb.append("Q_FIELD.Q_OP_GROUP_NAME, \n");
            sb.append("Q_FIELD.DB_FIELD \n");
            sb.append("FROM Q_FIELD \n");
            sb.append("INNER JOIN Q_TYPE_FIELDS on Q_TYPE_FIELDS.Q_FIELD_ID = Q_FIELD.ID \n");
            sb.append("WHERE Q_TYPE_FIELDS.Q_TYPE = :qType \n");
            sb.append("ORDER BY Q_FIELD.ID");
            String sql = sb.toString();

            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sql)
                    .addScalar("ID", StandardBasicTypes.LONG)
                    .addScalar("DISPLAY_KEY", StandardBasicTypes.STRING)
                    .addScalar("GROUPING_KEY", StandardBasicTypes.STRING)
                    .addScalar("Q_OP_GROUP_NAME", StandardBasicTypes.STRING)
                    .addScalar("DB_FIELD", StandardBasicTypes.STRING);
            query.setParameter("qType", queryType);
            response = new ArrayList<>();
            List<Object[]> items = query.list();
            for ( Object[] item : items ) {
                QField qf = new QField();
                qf.setId((Long)item[0]);
                qf.setDisplayKey((String)item[1]);
                qf.setGroupingKey((String)item[2]);
                qf.setqOpGroupName((String)item[3]);
                qf.setDbField((String)item[4]);
                needed.add(qf.getqOpGroupName());
                response.add(qf);
            }
            QueryDAO.fieldMap.put(queryType, response);
        } else {
            // build needed
            for ( QField qf : response ) {
                needed.add(qf.getqOpGroupName());
            }
        }
        return response;
    }
    
    public List<QOperation> getQueryOperations(Set<String> needed, String busUnit) throws Exception {
        List<QOperation> response = new ArrayList<>();
        // Iterate types needed
        for ( String name : needed ) {
            List<QOperation> temp = QueryDAO.opMap.get(name);
            if ( temp == null ) {
                // get the op_group
                QOpGroup grp = getOpGroup(name);
                if ( grp == null ) {
                    throw new NullPointerException("Operation Group not found");
                }
                Session session = sessionFactory.getCurrentSession();
                if ( grp.getQuery() == null ) {
                    Criteria cr = session.createCriteria(QOperation.class);
                    cr.add(Restrictions.eq("qOpGroupName", name));
                    temp = (List<QOperation>) cr.list();
                    QueryDAO.opMap.put(name, temp);
                } else {
                    String sql = grp.getQuery();
                    SQLQuery query = session.createSQLQuery(sql);
                    if ( sql.contains(":businessUnit") ) {
                        query.setParameter("businessUnit", busUnit);
                    }
                    List<Object[]> queryResponse = query.list();
                    temp = new ArrayList<>();
                    for ( Object[] line : queryResponse ) {
                        QOperation nop = new QOperation();
                        nop.setId(name + "-" + (String)line[0]);
                        nop.setDisplayKey((String)line[1]);
                        nop.setqOpGroupName(name);
                        nop.setTemplate(grp.getTemplate());
                        nop.setValueType(grp.getValueType());
                        nop.setValueAllowed(grp.getValueAllowed());
                        temp.add(nop);
                    }
                }
            }
            response.addAll(temp);
        }
        return response;    
    }
    
    public QOpGroup getOpGroup(String name) {
        QOpGroup response = QueryDAO.groupMap.get(name);
        if ( response == null ) {
            Session session = sessionFactory.getCurrentSession();
            Criteria cr = session.createCriteria(QOpGroup.class);
            cr.add(Restrictions.eq("name", name));
            response = (QOpGroup) cr.uniqueResult();
            QueryDAO.groupMap.put(name, response);
        }
        return response;
    }
    
}
