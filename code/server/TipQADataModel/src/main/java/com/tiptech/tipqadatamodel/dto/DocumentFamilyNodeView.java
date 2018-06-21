/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class DocumentFamilyNodeView {
    
    private String description;
    private String className;
    private List<DocumentFamilyNodeView> children;

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getClassName() {
        return className;
    }

    public void setClassName(String className) {
        this.className = className;
    }
    
    public List<DocumentFamilyNodeView> getChildren() {
        return children;
    }

    public void setChildren(List<DocumentFamilyNodeView> children) {
        this.children = children;
    }
    
}
