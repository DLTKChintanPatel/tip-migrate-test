// LINT_TAG FEEC22CF75F2B88A3AD52CD1BDED7700DB80EA0C6469B11F9B905406969FCE39
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWarehouseToItemRel;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;

import java.util.Objects;
import org.hibernate.Transaction;


@Repository(value = "GWarehouseToItemRelDAO")
public class GWarehouseToItemRelDAO extends BaseDAO {

    public Boolean updateSaveWarehouseItemRel(GWarehouseToItemRel warehouseToItemRel, boolean isNewRecord){

        if(isNewRecord){
            warehouseToItemRel.setrStatus("A");
        }
        return saveOrUpdate(warehouseToItemRel);
    }
    public Boolean saveOrUpdateWarehouseItemRel(GWarehouseToItemRel warehouseToItemRel,boolean isNewRecord){
        Session session = sessionFactory.openSession();
        Boolean isSuccess = true;
        Transaction tx = null ; 
        try{
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(isNewRecord){
                warehouseToItemRel.setrStatus("A");
            }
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
        Criteria cr = session.createCriteria(GWarehouseToItemRel.class);
        cr.add(Restrictions.eq("warehouse", warehouse));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("partNumber", partNumber));
        GWarehouseToItemRel warehouseToItemRel = (GWarehouseToItemRel) cr.uniqueResult();
        if (Objects.isNull(warehouseToItemRel)) {
            warehouseToItemRel = new GWarehouseToItemRel();
            warehouseToItemRel.setBusinessUnit(businessUnit);

            //defaults for new record
            warehouseToItemRel.setrStatus("A");
        }
        return warehouseToItemRel;
    }

}
