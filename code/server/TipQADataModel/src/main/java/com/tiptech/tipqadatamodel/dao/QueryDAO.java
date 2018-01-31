/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.QField;
import com.tiptech.tipqadatamodel.domain.QJoin;
import com.tiptech.tipqadatamodel.domain.QOpGroup;
import com.tiptech.tipqadatamodel.domain.QOperation;
import com.tiptech.tipqadatamodel.domain.QSavedQuery;
import com.tiptech.tipqadatamodel.domain.QTypeFields;
import com.tiptech.tipqadatamodel.dto.QueryTypeDTO;
import com.tiptech.tipqadatamodel.util.QueryProcess;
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
import org.hibernate.Transaction;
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
    
    static Map<Long, QField> allField = new ConcurrentHashMap<>();
    static Map<String, QOperation> allOps = new ConcurrentHashMap<>();
    static Map<String, List<QField>> fieldMap = new ConcurrentHashMap<>();
    static Map<String, List<QOperation>> opMap = new ConcurrentHashMap<>();
    static Map<String, QOpGroup> groupMap = new ConcurrentHashMap<>();
    static Map<String, QField> fieldList = new ConcurrentHashMap<>();
    
    
    private void loadAllFields() {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(QField.class);
        List<QField> items = (List<QField>) cr.list();
        for ( QField qf : items ) {
            if ( ! QueryDAO.allField.containsKey(qf.getId()) ) {
                QueryDAO.allField.put(qf.getId(), qf);
            }
            
            if ( ! QueryDAO.fieldList.containsKey(qf.getDbField()) ) {
                QueryDAO.fieldList.put(qf.getDbField(), qf);
            }
        }
        
        
    }
    
    private void loadStaticOps() {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(QOperation.class);
        List<QOperation> items = (List<QOperation>) cr.list();
        for ( QOperation qop : items ) {
            if ( ! QueryDAO.allOps.containsKey(qop.getId()) ) {
                QueryDAO.allOps.put(qop.getId(), qop);
            }
        }
    }
    
    public List<QField> getQueryFields(String queryType) throws Exception {
        List<QField> response = null;
        if ( QueryDAO.fieldMap != null ) {
            response = QueryDAO.fieldMap.get(queryType);
        } else {
            QueryDAO.fieldMap = new ConcurrentHashMap<>();
        }
        if ( response == null ) {
            Session session = sessionFactory.getCurrentSession();
            Criteria cr = session.createCriteria(QTypeFields.class);
            cr.add(Restrictions.eq("qType", queryType));
            List<QTypeFields> items = (List<QTypeFields>) cr.list();
            response = new ArrayList<>();
            for ( QTypeFields item : items ) {
                QField qf = getFieldById(item.getqFieldId());
                if ( qf != null ) {
                    response.add(qf);
                }
            }
            QueryDAO.fieldMap.put(queryType, response);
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
                    SQLQuery query = session.createSQLQuery(sql)
                            .addScalar("KEY", StandardBasicTypes.LONG)
                            .addScalar("VAL", StandardBasicTypes.STRING);
                    if ( sql.contains(":businessUnit") ) {
                        query.setParameter("businessUnit", busUnit);
                    }
                    List<Object[]> queryResponse = query.list();
                    temp = new ArrayList<>();
                    for ( Object[] line : queryResponse ) {
                        QOperation nop = new QOperation();
                        nop.setId(name + "-" + line[0].toString());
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
    
    public List<QSavedQuery> getSavedQueries(String login, String qType) {
        logger.debug("login: " + login);
        logger.debug("qType: " + qType);
        List<QSavedQuery> response;
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(QSavedQuery.class);
        cr.add(Restrictions.eq("ownerId", login));
        cr.add(Restrictions.eq("qType", qType));
        
        response = (List<QSavedQuery>) cr.list();
        logger.debug("getSavedQueries count = " + response.size());
        return response;
    }
    
    public QSavedQuery getDefaultQuery(String login, String qType) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(QSavedQuery.class);
        cr.add(Restrictions.eq("ownerId", login));
        cr.add(Restrictions.eq("qType", qType));
        cr.add(Restrictions.eq("qDefault", "T"));
        
        QSavedQuery response = (QSavedQuery) cr.uniqueResult();
        return response;
    }
    
    public QSavedQuery saveQuery(String login, Long id, String name, String qType, String qDefault, String conditions) {
        Session session = sessionFactory.getCurrentSession();
        if ( "T".equals(qDefault) ) {
            // clear existing T flag
            StringBuilder sql = new StringBuilder(2048);
            sql.append("UPDATE Q_SAVED_QUERY \n");
            sql.append("SET Q_DEFAULT = 'F' \n");
            sql.append("WHERE OWNER_ID = :login \n");
            sql.append("AND Q_TYPE = :qType \n");
            sql.append("AND Q_DEFAULT = 'T' ");
            logger.debug(sql.toString());
            SQLQuery query = session.createSQLQuery(sql.toString());
            query.setParameter("login", login);
            query.setParameter("qType", qType);
            int changeCnt = query.executeUpdate();
            logger.debug("QueryDAO.saveQuery.changeCnt: " + changeCnt);
        }
        
        if ( id == null || id == 0 ) {
            // new query to save
            QSavedQuery newq = new QSavedQuery();
            newq.setOwnerId(login);
            newq.setName(name);
            newq.setqType(qType);
            newq.setqDefault(qDefault);
            newq.setConditions(conditions);
            session.save(newq);
            return newq;
        } else {
            // update existing query
            Criteria cr = session.createCriteria(QSavedQuery.class);
            cr.add(Restrictions.eq("id", id));
            cr.add(Restrictions.eq("ownerId", login));
            cr.add(Restrictions.eq("qType", qType));
            QSavedQuery myq = (QSavedQuery) cr.uniqueResult();
            myq.setConditions(conditions);
            myq.setqDefault(qDefault);
            session.save(myq);
            return myq;
        }
    }
    
    public QSavedQuery getQueryById(long id) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(QSavedQuery.class);
        cr.add(Restrictions.eq("id", id));
        QSavedQuery userQuery = (QSavedQuery) cr.uniqueResult();
        return userQuery;
    }
    
    public boolean deleteUserQuery(QSavedQuery userQuery) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.delete(userQuery);
            tx.commit(); 
            session.close(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close(); 
            isSuccess = false;
            throw e; 
        } 
        return isSuccess;
    }
    
    public QField getFieldById(Long id) {
        QField response = QueryDAO.allField.get(id);
        if ( response == null ) {
            loadAllFields();
            response = QueryDAO.allField.get(id);
        }
        return response;
    }
    
    public QField getFieldByDBKey(String dbKey) {
        QField response = QueryDAO.fieldList.get(dbKey);
        if ( response == null ) {
            loadAllFields();
            response = QueryDAO.fieldList.get(dbKey);
        }
        return response;
    }
    
    public QOperation getOpById(String id) {
        QOperation qop = null;
        int idx = id.indexOf("-");
        if ( idx > 0 ) {
            String groupName = id.substring(0, idx);
            QOpGroup og = getOpGroup(groupName);
            qop = new QOperation();
            qop.setId(id);
            qop.setTemplate(og.getTemplate());
            qop.setqOpGroupName(groupName);
            qop.setValueAllowed(og.getValueAllowed());
            qop.setValueType(og.getValueType());
        } else {
            qop = QueryDAO.allOps.get(id);
            if ( qop == null ) {
                loadStaticOps();
                qop = QueryDAO.allOps.get(id);
            }
        }
        return qop;
    }
    
    public String getJoin(String queryType, String tableName) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(QJoin.class);
        cr.add(Restrictions.eq("qType", queryType));
        cr.add(Restrictions.eq("joinTable", tableName));
        QJoin join  = (QJoin) cr.uniqueResult();
        if ( join != null ) {
            return join.getJoinText();
        } else {
            return "";
        }
    }
    
}
