/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 *
 * @author pkk
 */
public class QueryOptionsDTO {
    private List<String> joins;
    private List<String> criteria;
    private Map<String,List> variables;
    
    public QueryOptionsDTO() {
        this.joins = new ArrayList();
        this.criteria = new ArrayList();
        this.variables = new HashMap();
    }
    
    public QueryOptionsDTO(List<String> joins, List<String> criteria, Map<String,List> variables) {
        if ( joins != null ) {
            this.joins = joins;
        } else {
            this.joins = new ArrayList();
        }
        if ( criteria != null ) {
            this.criteria = criteria;
        } else {
            this.criteria = new ArrayList();
        }
        if ( variables != null ) {
            this.variables = variables;
        } else {
            this.variables = new HashMap();
        }
    }
    
    public QueryOptionsDTO(List<String> joins, List<String> criteria) {
        if ( joins != null ) {
            this.joins = joins;
        } else {
            this.joins = new ArrayList();
        }
        if ( criteria != null ) {
            this.criteria = criteria;
        } else {
            this.criteria = new ArrayList();
        }
        this.variables = new HashMap();
    }

    public List<String> getJoins() {
        return joins;
    }

    public void setJoins(List joins) {
        this.joins = joins;
    }

    public List<String> getCriteria() {
        return criteria;
    }

    public void setCriteria(List criteria) {
        this.criteria = criteria;
    }

    public Map<String, List> getVariables() {
        return variables;
    }
    
    public void setVariables(Map<String, List> variables) {
        this.variables = variables;
    }

}
