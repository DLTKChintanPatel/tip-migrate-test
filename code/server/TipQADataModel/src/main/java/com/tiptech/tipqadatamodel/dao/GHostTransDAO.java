// LINT_TAG C388DBC2E86374AFAD9AE3A388C236600241E460A5AB8B5CB1B88FC300BB6F57
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostTrans;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

@Repository(value = "gHostTransDAO")
public class GHostTransDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public void saveOrUpdateGHostTrans(GHostTrans gHostTrans, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        try {
            if(isNew) {
                session.save(gHostTrans);
            } else {
                session.update(gHostTrans);
            }
        } catch (Exception e) {
            e.printStackTrace();
        } finally {

        }
    }

}
