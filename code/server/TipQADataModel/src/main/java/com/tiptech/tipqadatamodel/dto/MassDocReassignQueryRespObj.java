/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Dhaivat
 */
public class MassDocReassignQueryRespObj {
    private Long sequence;
    private String assigned;
    private String newAssigned;
    private String author;
    private String newAuthor;
    private String loginId;
    private String supervisor;
    private String newSupervisor;
    private String revisedBy;
    private String module;
    private long revision;
    private String businessUnit;

    public MassDocReassignQueryRespObj() {
    }
    
    

    public MassDocReassignQueryRespObj(Object[] element) {
        this.sequence = ((Number)element[0]).longValue();
        this.assigned = (String)element[1];
        this.newAssigned = (String)element[2];
        this.author = (String)element[3];
        this.newAuthor = (String)element[4];
        this.revisedBy = (String)element[5];
        this.module = (String)element[6];
        this.revision = ((Number)element[8]).longValue();
        this.businessUnit = (String)element[9];
    }

    public MassDocReassignQueryRespObj(String loginId, long revision, String businessUnit, String supervisor) {
        this.loginId = loginId;
        this.revision = revision;
        this.businessUnit = businessUnit;
        this.supervisor = supervisor;
    }
    
    

    public Long getSequence() {
        return sequence;
    }

    public void setSequence(Long sequence) {
        this.sequence = sequence;
    }

    public String getAssigned() {
        return assigned;
    }

    public void setAssigned(String assigned) {
        this.assigned = assigned;
    }

    public String getNewAssigned() {
        return newAssigned;
    }

    public void setNewAssigned(String newAssigned) {
        this.newAssigned = newAssigned;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public String getNewAuthor() {
        return newAuthor;
    }

    public void setNewAuthor(String newAuthor) {
        this.newAuthor = newAuthor;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getSupervisor() {
        return supervisor;
    }

    public void setSupervisor(String supervisor) {
        this.supervisor = supervisor;
    }

    public String getNewSupervisor() {
        return newSupervisor;
    }

    public void setNewSupervisor(String newSupervisor) {
        this.newSupervisor = newSupervisor;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public String getModule() {
        return module;
    }

    public void setModule(String module) {
        this.module = module;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    
}
