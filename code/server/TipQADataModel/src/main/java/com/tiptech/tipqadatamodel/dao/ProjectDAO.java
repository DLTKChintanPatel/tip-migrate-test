// LINT_TAG EC46D07373BB8BE528F3A483347591044BD1AA51B3667AD2C73537DA5673359A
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
       if(isNewRecord){
           project.setrStatus("A");     
        }
        return saveObject(project);
    }
   
   public Boolean updateSaveProjectTask(GProjectTask project, Boolean isNewRecord) throws Exception{
       if(isNewRecord){
           project.setrStatus("A");     
        }
        return saveObject(project);
    }
    
}
