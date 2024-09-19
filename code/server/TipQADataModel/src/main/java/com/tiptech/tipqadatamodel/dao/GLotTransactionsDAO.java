// LINT_TAG C3DC7A8C7BB6B4B9CCEF09E1F97A2C9FC211FC2E890D51DABE06A4713530A01F
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GLotTransactions;
import com.tiptech.tipqadatamodel.domain.STGInventoryTransaction;
import com.tiptech.tipqadatamodel.domain.StgLotTransactions;
import com.tiptech.tipqadatamodel.dto.ValidateGLotTransRequestDTO;
import com.tiptech.tipqadatamodel.dto.ValidateGLotTransResponseDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;



@Repository(value = "GLotTransactionsDAO")
@Transactional
public class GLotTransactionsDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public GLotTransactions getGInvTransactionFromStg(STGInventoryTransaction stgInventoryTransaction) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<GroupQueryCondition> groupQueryConditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", stgInventoryTransaction.getPartNumber()));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", stgInventoryTransaction.getBusinessUnit()));

        if (stgInventoryTransaction.getWarehouse() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "warehouse", stgInventoryTransaction.getWarehouse()));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "warehouse", null));
        }
        if (stgInventoryTransaction.getSubinventoryCode() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "subinventory", stgInventoryTransaction.getSubinventoryCode()));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "subinventory", null));
        }
        if(stgInventoryTransaction.getPartRevision() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "partRevision", stgInventoryTransaction.getPartRevision()));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "partRevision", null));
        }
        if (stgInventoryTransaction.getRowOrShelf() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "row", stgInventoryTransaction.getRowOrShelf()));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "row", null));
        }
        if (stgInventoryTransaction.getRack() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "rack", stgInventoryTransaction.getRack()));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "rack", null));
        }
        if (stgInventoryTransaction.getBin() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "bin", stgInventoryTransaction.getBin()));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "bin", null));
        }
        if (stgInventoryTransaction.getLotNumber() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "lotNumber", stgInventoryTransaction.getLotNumber()));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "lotNumber", null));
        }
        if(stgInventoryTransaction.getLocatorId() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "locatorId", stgInventoryTransaction.getLocatorId()));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "locatorId", null));
        }
        if(stgInventoryTransaction.getPlanningGroup() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "planningGroup", stgInventoryTransaction.getPlanningGroup()));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "planningGroup", null));
        }

        if(stgInventoryTransaction.getInvAbbr() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "invAbbr", stgInventoryTransaction.getInvAbbr()));
        } else {
            conditions.add(new QueryCondition(ConditionType.NULL, "invAbbr", null));
        }

        if (stgInventoryTransaction.getProjectId() != null && stgInventoryTransaction.getTaskId() != null) {
            groupQueryConditions.add(new GroupQueryCondition(GroupCondtionOperationType.OR,
                    List.of(new QueryCondition(ConditionType.EQ, "projectId", stgInventoryTransaction.getProjectId()),
                            new QueryCondition(ConditionType.EQ, "taskId", stgInventoryTransaction.getTaskId()))));
        } else if (stgInventoryTransaction.getProjectId() == null && stgInventoryTransaction.getTaskId() == null) {
            groupQueryConditions.add(new GroupQueryCondition(GroupCondtionOperationType.OR,
                    List.of(new QueryCondition(ConditionType.NULL, "projectId", null),
                            new QueryCondition(ConditionType.NULL, "taskId", null))));
        } else if (stgInventoryTransaction.getProjectId() == null) {
            groupQueryConditions.add(new GroupQueryCondition(GroupCondtionOperationType.OR,
                    List.of(new QueryCondition(ConditionType.NULL, "projectId", null),
                            new QueryCondition(ConditionType.EQ, "taskId", stgInventoryTransaction.getTaskId()))));
        } else {
            groupQueryConditions.add(new GroupQueryCondition(GroupCondtionOperationType.OR,
                    List.of(new QueryCondition(ConditionType.EQ, "projectId", stgInventoryTransaction.getProjectId()),
                            new QueryCondition(ConditionType.NULL, "taskId", null))));
        }
        List<OrderCondition> orders = new ArrayList<>();
		orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "gLotTransactionsPk"));
        List<GLotTransactions> gLotTransactionsList = queryList(GLotTransactions.class, conditions, orders, session, groupQueryConditions, 1);
        GLotTransactions gLotTransactions;
        if(gLotTransactionsList == null || gLotTransactionsList.isEmpty()) {
            gLotTransactions = new GLotTransactions();
            gLotTransactions.setrStatus("A");
        } else {
            gLotTransactions = gLotTransactionsList.get(0);
        }
        return  gLotTransactions;
    }

    public GLotTransactions getGLotTransactionFromStg(StgLotTransactions stgLotTransactions) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<GroupQueryCondition> groupQueryConditions = new ArrayList<>();
        if(!StringHelper.isNullorEmpty(stgLotTransactions.getBusinessUnit())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit",stgLotTransactions.getBusinessUnit()));
        }
        if(stgLotTransactions.getLotNumber() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "lotNumber", stgLotTransactions.getLotNumber()));
        }
        else {
            conditions.add(new QueryCondition(ConditionType.NULL, "lotNumber", null));
        }
        if(stgLotTransactions.getWarehouse() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "warehouse", stgLotTransactions.getWarehouse()));
        }
        else {
            conditions.add(new QueryCondition(ConditionType.NULL, "warehouse", null));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber",stgLotTransactions.getPartNumber()));
        if(stgLotTransactions.getSubinventory() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "subinventory", stgLotTransactions.getSubinventory()));
        }
        else {
            conditions.add(new QueryCondition(ConditionType.NULL, "subinventory", null));
        }
        if(stgLotTransactions.getRow() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "row", stgLotTransactions.getRow()));
        }
        else {
            conditions.add(new QueryCondition(ConditionType.NULL, "row", null));
        }
        if(stgLotTransactions.getRack() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "rack", stgLotTransactions.getRack()));
        }  else {
            conditions.add(new QueryCondition(ConditionType.NULL, "rack", null));
        }
        if(stgLotTransactions.getBin() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "bin", stgLotTransactions.getBin()));
        }  else {
            conditions.add(new QueryCondition(ConditionType.NULL, "bin", null));
        }

        if(stgLotTransactions.getProjectId() != null && stgLotTransactions.getTaskId() != null) {
            groupQueryConditions.add(new GroupQueryCondition(GroupCondtionOperationType.OR,
                    List.of(new QueryCondition(ConditionType.EQ, "projectId", stgLotTransactions.getProjectId()),
                            new QueryCondition(ConditionType.EQ, "taskId", stgLotTransactions.getTaskId()))));
        }
        else if(stgLotTransactions.getProjectId() == null && stgLotTransactions.getTaskId() == null) {
            groupQueryConditions.add(new GroupQueryCondition(GroupCondtionOperationType.OR,
                    List.of(new QueryCondition(ConditionType.NULL, "projectId", null),
                            new QueryCondition(ConditionType.NULL, "taskId", null))));
        }
        else if(stgLotTransactions.getProjectId() == null) {
            groupQueryConditions.add(new GroupQueryCondition(GroupCondtionOperationType.OR,
                    List.of(new QueryCondition(ConditionType.NULL, "projectId", null),
                            new QueryCondition(ConditionType.EQ, "taskId", stgLotTransactions.getTaskId()))));
        }
        else {
            groupQueryConditions.add(new GroupQueryCondition(GroupCondtionOperationType.OR,
                    List.of(new QueryCondition(ConditionType.EQ, "projectId", stgLotTransactions.getProjectId()),
                            new QueryCondition(ConditionType.NULL, "taskId", null))));
        }
        List<OrderCondition> orders = new ArrayList<>();
		orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "gLotTransactionsPk"));
        List<GLotTransactions> gLotTransactionsList = queryList(GLotTransactions.class, conditions, orders, session, groupQueryConditions, 1);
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
            sql.append(" SELECT G_LOT_TRANSACTIONS.* FROM G_LOT_TRANSACTIONS WHERE PART_NUMBER ");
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
            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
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

    public Boolean decrementTransactQuantity(String lotNumber, BigDecimal transactionQuantity, String tableName, String partNumber, String invAbrev) {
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
                if(!StringHelper.isNullorEmpty(partNumber)) {
                    sql.append(" AND PART_NUMBER = '" + partNumber + "' ");
                }
                if(!StringHelper.isNullorEmpty(invAbrev)) {
                    sql.append(" AND INV_ABREV = '" + invAbrev + "' ");
                }
            } else {
                sql.append(" = '" + lotNumber + "' ");
            }
            NativeQuery sqlQuery = session.createNativeQuery(sql.toString());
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

    public GLotTransactions getGLotTransaction(String lotCode, Long taskId, Long projectId,
                                               String warehouse, String partNumber, String row, String rack, String bin,
                                               String subinventory, String locatorId, String locator, String planningGroup, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<GroupQueryCondition> groupQueryConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit",businessUnit));

//        if(lotCode != null) {
//            conditions.add(new QueryCondition(ConditionType.EQ, "lotNumber", lotCode));
//        }

        if(warehouse != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "warehouse", warehouse));
        }

        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber",partNumber));

        if(row != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "row", row));
        }

        if(rack != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "rack", rack));
        }

        if(bin != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "bin", bin));
        }

        if(subinventory != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "subinventory", subinventory));
        }

        if(locatorId != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "locatorId", locatorId));
        }

        if(locator != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "locator", locator));
        }

        if(planningGroup != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "planningGroup", planningGroup));
        }

        if(projectId != null && taskId != null) {
            groupQueryConditions.add(new GroupQueryCondition(GroupCondtionOperationType.OR,
                    List.of(new QueryCondition(ConditionType.EQ, "projectId", projectId),
                            new QueryCondition(ConditionType.EQ, "taskId", taskId))));
        }
        else if(projectId == null && taskId == null) {
            groupQueryConditions.add(new GroupQueryCondition(GroupCondtionOperationType.OR,
                    List.of(new QueryCondition(ConditionType.NULL, "projectId", null),
                            new QueryCondition(ConditionType.NULL, "taskId", null))));
        }

        else if(projectId == null) {
            groupQueryConditions.add(new GroupQueryCondition(GroupCondtionOperationType.OR,
                    List.of(new QueryCondition(ConditionType.NULL, "projectId", null),
                            new QueryCondition(ConditionType.EQ, "taskId", taskId))));
        }
        else {
            groupQueryConditions.add(new GroupQueryCondition(GroupCondtionOperationType.OR,
                    List.of(new QueryCondition(ConditionType.EQ, "projectId", projectId),
                            new QueryCondition(ConditionType.NULL, "taskId", null))));
        }

        List<OrderCondition> orders = new ArrayList<>();
		orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "gLotTransactionsPk"));
        List<GLotTransactions> gLotTransactionsList = queryList(GLotTransactions.class, conditions, orders, session, groupQueryConditions, 1);
        if(gLotTransactionsList.isEmpty()) {
            return null;
        } else {
            return gLotTransactionsList.get(0);
        }
    }
    
    public GLotTransactions getGLotTransactionFromPk(long gLotTransactionsPk) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        
        conditions.add(new QueryCondition(ConditionType.EQ, "gLotTransactionsPk", gLotTransactionsPk));
        
        GLotTransactions gLotTransactions = querySingle(session, GLotTransactions.class, conditions);
        return  gLotTransactions;
    }
}


