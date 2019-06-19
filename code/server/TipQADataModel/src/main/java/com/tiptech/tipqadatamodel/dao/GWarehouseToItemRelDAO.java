// LINT_TAG 7FFD28C5F999C5D87326BBAB493644786587FF48C4EF7120E8DA295F03F420A9
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWarehouseToItemRel;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;

import java.util.Objects;


@Repository(value = "GWarehouseToItemRelDAO")
public class GWarehouseToItemRelDAO extends BaseDAO {

    public Boolean updateSaveWarehouseItemRel(GWarehouseToItemRel warehouseToItemRel, boolean isNewRecord){

        if(isNewRecord){
            warehouseToItemRel.setrStatus("A");
        }
        return saveOrUpdate(warehouseToItemRel);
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
