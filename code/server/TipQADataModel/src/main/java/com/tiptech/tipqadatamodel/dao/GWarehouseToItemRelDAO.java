// LINT_TAG 341BA7FB98A92AB7FD351C34B6D7BA90DF7115995FBF774F252128D7C5D78DC4
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWarehouseToItemRel;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import org.hibernate.Transaction;
import org.springframework.transaction.annotation.Transactional;


@Repository(value = "GWarehouseToItemRelDAO")
@Transactional
public class GWarehouseToItemRelDAO extends BaseDAO {

    public Boolean updateSaveWarehouseItemRel(GWarehouseToItemRel warehouseToItemRel, boolean isNewRecord){

        if(isNewRecord){
            warehouseToItemRel.setrStatus("A");
        }
        return saveOrUpdate(warehouseToItemRel);
    }

    public Boolean saveOrUpdateWarehouseItemRel(GWarehouseToItemRel warehouseToItemRel){
        Session session = sessionFactory.openSession();
        Boolean isSuccess = true;
        Transaction tx = null ;
        try{
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(warehouseToItemRel);
            tx.commit();
        } catch (Exception e) {
            isSuccess = false;
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally{
            session.close();
        }
        return isSuccess ;
    }

    public GWarehouseToItemRel getWarehouseToItemRel(String businessUnit, String partNumber, String warehouse){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "warehouse", warehouse, "gWarehouseToltemRelId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit, "gWarehouseToltemRelId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber, "gWarehouseToltemRelId"));
        GWarehouseToItemRel warehouseToItemRel = querySingle(session, GWarehouseToItemRel.class, conditions);
        if (Objects.isNull(warehouseToItemRel)) {
            warehouseToItemRel = new GWarehouseToItemRel();
            warehouseToItemRel.setBusinessUnit(businessUnit);

            //defaults for new record
            warehouseToItemRel.setrStatus("A");
        }
        return warehouseToItemRel;
    }

    public GWarehouseToItemRel getWarehouseToItemRel(String businessUnit, String partNumber, String warehouse, String hostOrganization){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "warehouse", warehouse, "gWarehouseToItemRelId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit, "gWarehouseToItemRelId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber, "gWarehouseToItemRelId"));
        if(!StringHelper.isNullorEmpty(hostOrganization)){
            conditions.add(new QueryCondition(ConditionType.EQ, "hostOrganization", hostOrganization,"gWarehouseToItemRelId"));
        }
        GWarehouseToItemRel warehouseToItemRel = querySingle(session, GWarehouseToItemRel.class, conditions);
        return warehouseToItemRel;
    }

}
