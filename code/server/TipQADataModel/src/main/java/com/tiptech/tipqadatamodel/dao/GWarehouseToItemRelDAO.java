// LINT_TAG CE830CB3022B26136542FA5A1882ED226A886D603D67B1696A2DB1AC03DB51B5
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWarehouseToItemRel;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;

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

    public GWarehouseToItemRel getWarehouseToItemRel(String businessUnit, String partNumber, String warehouse, String hostOrganization){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GWarehouseToItemRel.class);
        cr.add(Restrictions.eq("warehouse", warehouse));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("partNumber", partNumber));
        if(!StringHelper.isNullorEmpty(hostOrganization)){
            cr.add(Restrictions.eq("hostOrganization", hostOrganization));
        }
        GWarehouseToItemRel warehouseToItemRel = (GWarehouseToItemRel) cr.uniqueResult();
        return warehouseToItemRel;
    }

}
