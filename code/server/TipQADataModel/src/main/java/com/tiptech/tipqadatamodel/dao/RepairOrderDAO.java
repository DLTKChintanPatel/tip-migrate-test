// LINT_TAG D8D085A7CC98769F2450B3BD610AF51EBD0D7A67A757B03866C54012DF69B11F

package com.tiptech.tipqadatamodel.dao;



import com.tiptech.tipqadatamodel.domain.GRepairOrders;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;


/**
 *
 * @author lgh
 */

@Repository(value = "RepairOrderDAO")
public class RepairOrderDAO extends BaseDAO {

   public Boolean updateSaveRepairOrder(GRepairOrders repairOrder, Boolean isNewRecord) throws Exception{
        Boolean response = false;
        //Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            //tx = session.beginTransaction();
            //tx.setTimeout(1000);

            if(isNewRecord){
                repairOrder.setRStatus("A");
                session.save(repairOrder);
            }
            else{
                session.update(repairOrder);
            }

            //tx.commit();
            session.close();
            response = true;
        } catch (Exception e) {
            /*if (tx != null) {
                tx.rollback();
            }*/
            session.close();
            throw e;
        }
        return response;
    }
    
}
