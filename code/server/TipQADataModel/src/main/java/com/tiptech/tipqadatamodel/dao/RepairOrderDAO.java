// LINT_TAG BC36D467FCD7F2E37B8CACF39301DE23AE9B3A62FC9C01E1C009D08461FC404E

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
        Transaction tx = null;;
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
            response = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return response;
    }
    
}
