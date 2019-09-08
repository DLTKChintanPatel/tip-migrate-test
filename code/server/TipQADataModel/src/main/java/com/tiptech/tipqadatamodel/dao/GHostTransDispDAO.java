// LINT_TAG AE63B57229B8F986AFF1CD01E926F6062B51E167BA98707222079C1EC587F114
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "gHostTransDispDAO")
@Transactional
public class GHostTransDispDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public void saveOrUpdateGHostTrans(GHostTransDisp gHostTransDisp, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        try {
            if(isNew) {
                session.save(gHostTransDisp);
            } else {
                session.update(gHostTransDisp);
            }
        } catch (Exception e) {
            e.printStackTrace();
        } finally {

        }
    }
}
