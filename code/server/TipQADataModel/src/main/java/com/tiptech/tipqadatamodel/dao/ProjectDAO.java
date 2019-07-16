// LINT_TAG A7A53D8AD1162FDC27CA1418C67468BDF8601381E91232C13E54BB7FDCEC6004
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GProjectTask;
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
