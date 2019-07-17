// LINT_TAG 7D0CFC1D2F6A2CEFD8A841C680042F9BC27DD25C7E03C2C40DA8ABD8F3436C47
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
            session.save(project);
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
