// LINT_TAG 3EC22CBD2D0101C370C4AEFBD3B85D96EA81FA3566D266E530A4F025CB696292
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GProjectTask;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.springframework.stereotype.Repository;


/**
 *
 * @author lgh
 */

@Repository(value = "ProjectDAO")
public class ProjectDAO extends BaseDAO {

    public Boolean updateSaveProject(GProject project, Boolean isNewRecord) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                project.setrStatus("A");
                session.save(project);
            }
            else{
                session.update(project);
            }
            tx.commit();
            response = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        }
        finally{
            session.close();
        }
        return response;
    }


    public Boolean updateSaveProjectTask(GProjectTask project, Boolean isNewRecord) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                project.setrStatus("A");
                session.save(project);
            }
            else{
                session.update(project);
            }

            tx.commit();
            response = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        }
        finally{
            session.close();
        }
        return response;
    }
    
}
