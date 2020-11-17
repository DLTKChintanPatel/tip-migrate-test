// LINT_TAG E54ABA2034019AE34267BD29AD80E8FA98ADFC0A8F5CD92336F2EC26B9421FD4
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GLotTransactions;
import com.tiptech.tipqadatamodel.domain.StgLotTransactions;
import com.tiptech.tipqadatamodel.dto.ValidateGLotTransRequestDTO;
import com.tiptech.tipqadatamodel.dto.ValidateGLotTransResponseDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;



@Repository(value = "GLotTransactionsDAO")
@Transactional
public class GLotTransactionsDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public GLotTransactions getGLotTransactionFromStg(StgLotTransactions stgLotTransactions) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GLotTransactions.class);
        if(!StringHelper.isNullorEmpty(stgLotTransactions.getBusinessUnit())) {
            cr.add(Restrictions.eq("businessUnit",stgLotTransactions.getBusinessUnit()));
        }
        if(stgLotTransactions.getLotNumber() != null) {
            cr.add(Restrictions.eq("lotNumber", stgLotTransactions.getLotNumber()));
        }
        else {
            cr.add(Restrictions.isNull("lotNumber"));
        }
        if(stgLotTransactions.getWarehouse() != null) {
            cr.add(Restrictions.eq("warehouse", stgLotTransactions.getWarehouse()));
        }
        else {
            cr.add(Restrictions.isNull("warehouse"));
        }
        cr.add(Restrictions.eq("partNumber",stgLotTransactions.getPartNumber()));
        if(stgLotTransactions.getSubinventory() != null) {
            cr.add(Restrictions.eq("subinventory", stgLotTransactions.getSubinventory()));
        }
        else {
            cr.add(Restrictions.isNull("subinventory"));
        }
        if(stgLotTransactions.getRow() != null) {
            cr.add(Restrictions.eq("row", stgLotTransactions.getRow()));
        }
        else {
            cr.add(Restrictions.isNull("row"));
        }
        if(stgLotTransactions.getRack() != null) {
            cr.add(Restrictions.eq("rack", stgLotTransactions.getRack()));
        }  else {
            cr.add(Restrictions.isNull("rack"));
        }
        if(stgLotTransactions.getBin() != null) {
            cr.add(Restrictions.eq("bin", stgLotTransactions.getBin()));
        }  else {
            cr.add(Restrictions.isNull("bin"));
        }

        if(stgLotTransactions.getProjectId() != null && stgLotTransactions.getTaskId() != null) {
            cr.add(Restrictions.or(Restrictions.eq("projectId", stgLotTransactions.getProjectId()),
                    Restrictions.eq("taskId", stgLotTransactions.getTaskId())));
        }
        else if(stgLotTransactions.getProjectId() == null && stgLotTransactions.getTaskId() == null) {
            cr.add(Restrictions.or(Restrictions.isNull("projectId"),
                    Restrictions.isNull("taskId")));
        }
        else if(stgLotTransactions.getProjectId() == null) {
            cr.add(Restrictions.or(Restrictions.isNull("projectId"),
                    Restrictions.eq("taskId", stgLotTransactions.getTaskId())));
        }
        else {
            cr.add(Restrictions.or(Restrictions.eq("projectId", stgLotTransactions.getProjectId()),
                    Restrictions.isNull("taskId")));
        }
        cr.addOrder(Order.desc("gLotTransactionsPk"));
        cr.setMaxResults(1);
        List<GLotTransactions> gLotTransactionsList =  cr.list();
        GLotTransactions gLotTransactions;
        if(gLotTransactionsList == null || gLotTransactionsList.isEmpty()) {
            gLotTransactions = new GLotTransactions();
            gLotTransactions.setrStatus("A");
        } else {
            gLotTransactions = gLotTransactionsList.get(0);
        }
        return  gLotTransactions;
    }

    public Boolean saveGLotTransaction(GLotTransactions gLotTransactions, Boolean isNewRecord) {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                session.save(gLotTransactions);
            } else {
                session.update(gLotTransactions);
            }
            tx.commit();
            response = true;
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return response;
    }

    public ValidateGLotTransResponseDTO validateGLotTransactions(ValidateGLotTransRequestDTO request) {
        ValidateGLotTransResponseDTO response = new ValidateGLotTransResponseDTO();
        try {
            Session session = sessionFactory.getCurrentSession();
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" SELECT * FROM G_LOT_TRANSACTIONS WHERE PART_NUMBER ");
            if (StringHelper.isNullorEmpty(request.getPartNumber())) {
                sql.append(" IS NULL ") ;
            } else {
                sql.append(" = '" + request.getPartNumber() + "' ");
            }
            sql.append(" AND LOT_NUMBER ");
            if (StringHelper.isNullorEmpty(request.getLotNumber())) {
                sql.append(" IS NULL ");
            } else {
                sql.append(" = '" + request.getLotNumber() + "' ");
            }
            SQLQuery sqlQuery = session.createSQLQuery(sql.toString());
            sqlQuery.addEntity(GLotTransactions.class);
            List<GLotTransactions> queryResult = sqlQuery.list();
            if (queryResult.size() > 0) {
                response.setgLotTransactions(queryResult.get(0));
                response.setValid(true);
            } else {
                response.setValid(false);
            }
        } catch (Exception e) {
            response.setValid(false);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    public Boolean decrementTransactQuantity(String lotNumber, BigDecimal transactionQuantity, String tableName) {
        Boolean response = false;
        try {
            Session session = sessionFactory.getCurrentSession();
            StringBuilder sql = new StringBuilder(1024);
            sql.append(" UPDATE ");
            sql.append(tableName);
            sql.append(" SET TRANSACTION_QUANTITY = (TRANSACTION_QUANTITY - ");
            sql.append(transactionQuantity.doubleValue() + ") ");
            sql.append(" WHERE TRANSACTION_QUANTITY IS NOT NULL AND LOT_NUMBER ");
            if (StringHelper.isNullorEmpty(lotNumber)) {
                sql.append(" IS NULL ");
            } else {
                sql.append(" = '" + lotNumber + "' ");
            }
            SQLQuery sqlQuery = session.createSQLQuery(sql.toString());
            sqlQuery.executeUpdate();
            response = true;
        } catch (Exception e) {
            throw e;
        }
        return response;
    }

    public List<GLotTransactions> getLotTransaction(String lotCode, Long taskId, Long projectId,
                                                             String commonPlanningGroup, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GLotTransactions> query = builder.createQuery(GLotTransactions.class);
        Root<GLotTransactions> root = query.from(GLotTransactions.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("lotNumber"), lotCode));

        List<Predicate> conditions = new ArrayList<>();

        if(!StringHelper.isNullorEmpty(commonPlanningGroup)) {
            conditions.add(builder.equal(root.get("planningGroup"), commonPlanningGroup));
        }

        Predicate andPred = builder.isNull(root.get("planningGroup"));
        if (projectId != null) {
            andPred = builder.and(andPred, builder.or(builder.equal(root.get("projectId"), projectId),
                    builder.isNull(root.get("projectId"))));
        }

        if (taskId != null) {
            andPred = builder.and(andPred, builder.or(builder.equal(root.get("taskId"), taskId),
                    builder.isNull(root.get("taskId"))));
        }

        conditions.add(andPred);
        predicates.add(builder.or(conditions.toArray(new Predicate[conditions.size()])));

        query.select(root).where(predicates.toArray(new Predicate[predicates.size()]));
        List<GLotTransactions> results = session.createQuery(query).list();
        return results;
    }

}
