// LINT_TAG D4CDF83541A0FA1C40AADA2D545484C5EC9DB50D093EFECEABF8331BD5D59CE6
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
            session.close();
            response = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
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
            session.close();
            response = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        finally{
            session.close();
        }
        return response;
    }
    
}
