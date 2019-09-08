// LINT_TAG F005199F9C67DFADCD3D65252237CFF751903A4BFA453E326155ADC307C783F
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
