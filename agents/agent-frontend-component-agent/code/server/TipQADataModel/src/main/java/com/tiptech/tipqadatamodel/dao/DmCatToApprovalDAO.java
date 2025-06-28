// LINT_TAG D9236C3FB26EB25CD587F3D27BE641C40E3B147BB4E4162EBA9ACEC6C710C2E0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import static com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO.logger;
import com.tiptech.tipqadatamodel.domain.DmCatToAprovals;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Ryali
 */

@Repository(value = "DmCatToApprovalDAO")
@Transactional
public class DmCatToApprovalDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;

    public boolean saveOrUpdateDmCatToApproval(DmCatToAprovals dmCatToAprovals, boolean isApprovalGroupNew, boolean isDelete) throws Throwable {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isApprovalGroupNew) {
                session.save(dmCatToAprovals);
                
            } else {
                session.update(dmCatToAprovals);
            }
            if(isDelete){
                session.delete(dmCatToAprovals);
            }
            tx.commit();
        } catch (Throwable e) {
            if (tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return true;
    }
    
}
