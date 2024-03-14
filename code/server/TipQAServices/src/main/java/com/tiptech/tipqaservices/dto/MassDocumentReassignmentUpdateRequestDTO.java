/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.MassDocReassignQueryRespObj;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class MassDocumentReassignmentUpdateRequestDTO extends BaseRequestDTO{
    private String newAssignedTo;
    private String newAuthor;
    private String newSupervisor;
    private List<MassDocReassignQueryRespObj> docList;

    public String getNewAssignedTo() {
        return newAssignedTo;
    }

    public void setNewAssignedTo(String newAssignedTo) {
        this.newAssignedTo = newAssignedTo;
    }

    public String getNewAuthor() {
        return newAuthor;
    }

    public void setNewAuthor(String newAuthor) {
        this.newAuthor = newAuthor;
    }

    public String getNewSupervisor() {
        return newSupervisor;
    }

    public void setNewSupervisor(String newSupervisor) {
        this.newSupervisor = newSupervisor;
    }

    public List<MassDocReassignQueryRespObj> getDocList() {
        return docList;
    }

    public void setDocList(List<MassDocReassignQueryRespObj> docList) {
        this.docList = docList;
    }
    
    
    
}
