// LINT_TAG D4CE346ED97557358D422496D4E610D9FC44DBB084B848DAF17A88204B12CCB1

package com.tiptech.tipqadatamodel.dao;



import com.tiptech.tipqadatamodel.domain.GRepairOrders;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.springframework.stereotype.Repository;


/**
 *
 * @author lgh
 */

@Repository(value = "RepairOrderDAO")
public class RepairOrderDAO extends BaseDAO {

   public Boolean updateSaveRepairOrder(GRepairOrders repairOrder, Boolean isNewRecord) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                repairOrder.setRStatus("A");
                session.save(repairOrder);
            }
            else{
                session.update(repairOrder);
            }

            tx.commit();
            session.close();
            response = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return response;
    }
    
}
