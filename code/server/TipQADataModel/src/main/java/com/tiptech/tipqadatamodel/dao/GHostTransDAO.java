// LINT_TAG FBCE0492A1095DE8F3CFC2C1B6D52A6A8B721FA7B16BFF013B7628D738C332CF
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostTrans;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "gHostTransDAO")
@Transactional
public class GHostTransDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public void saveOrUpdateGHostTrans(GHostTrans gHostTrans, boolean isNew) {
        Session session = sessionFactory.openSession();
        try {
            if(isNew) {
                session.save(gHostTrans);
            } else {
                session.update(gHostTrans);
            }
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            session.close();
        }
    }
}
