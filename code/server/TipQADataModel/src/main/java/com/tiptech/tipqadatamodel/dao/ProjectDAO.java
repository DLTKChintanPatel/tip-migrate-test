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
import org.springframework.stereotype.Repository;


/**
 *
 * @author lgh
 */

@Repository(value = "ProjectDAO")
public class ProjectDAO extends BaseDAO {

   public Boolean updateSaveProject(GProject project, Boolean isNewRecord) throws Exception{
       if(isNewRecord){
           project.setrStatus("A");     
        }
       Boolean response = true;
       
        try(Session session = sessionFactory.openSession()) {
            if (isNewRecord) {
                session.save(project);
            } else {
                session.update(project);
            }
        } catch (Exception e) {
            response = false;
            throw e;
        }
        return response;
    }
   
    public Boolean updateSaveProjectTask(GProjectTask project, Boolean isNewRecord) throws Exception {
        if (isNewRecord) {
            project.setrStatus("A");
        }
        Boolean response = true;
        try (Session session = sessionFactory.openSession()) {
            session.save(project);
        } catch (Exception e) {
            response = false;
            throw e;
        }
        return response;
    }
    
}
