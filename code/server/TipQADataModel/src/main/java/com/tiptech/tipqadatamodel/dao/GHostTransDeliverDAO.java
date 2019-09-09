// LINT_TAG 4DC192B2CE0787992E98832FBDA4FD528F876D698833206621126FE1DF110EDC
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostTransDeliver;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "gHostTransDeliverDAO")
@Transactional
public class GHostTransDeliverDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public void saveOrUpdateGHostTransDeliver(GHostTransDeliver gHostTransDeliver, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        try {
            if(isNew) {
                session.save(gHostTransDeliver);
            } else {
                session.update(gHostTransDeliver);
            }
        } catch (Exception e) {
            e.printStackTrace();
        } finally {

        }
    }
}
