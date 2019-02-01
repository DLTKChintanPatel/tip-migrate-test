// LINT_TAG 3F53850DC1F71BC99F5B707C47EE3F8F29749F2F3519CA0D819F61213097FBA8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;

/**
 *
 * @author pkk
 */
public class QueryOptionsDTO implements Serializable {

    private List<String> joins;
    private List<String> criteria;
    private Map<String, List> lists;
    private Map<String, Date> dates;
    private List<SelectDTO> selects;
    private List<QuerySpecificDTO> specialRequests;

    public QueryOptionsDTO() {
        this.joins = new LinkedList<>();
        this.criteria = new ArrayList<>();
        this.lists = new HashMap<>();
        this.dates = new HashMap<>();
        this.selects = new LinkedList<>();
        this.specialRequests = new ArrayList<>();
    }

    public QueryOptionsDTO(List<String> joins, List<String> criteria, Map<String, List> variables, Map<String, Date> dates) {
        if(joins != null) {
            this.joins = joins;
        } else {
            this.joins = new ArrayList();
        }
        if(criteria != null) {
            this.criteria = criteria;
        } else {
            this.criteria = new ArrayList();
        }
        if(variables != null) {
            this.lists = variables;
        } else {
            this.lists = new HashMap();
        }
        if(dates != null) {
            this.dates = dates;
        } else {
            this.dates = new HashMap();
        }
    }

    public QueryOptionsDTO(List<String> joins, List<String> criteria) {
        if(joins != null) {
            this.joins = joins;
        } else {
            this.joins = new ArrayList();
        }
        if(criteria != null) {
            this.criteria = criteria;
        } else {
            this.criteria = new ArrayList();
        }
        this.lists = new HashMap();
    }

    public List<String> getJoins() {
        return joins;
    }

    public void setJoins(List<String> joins) {
        this.joins = joins;
    }

    public List<String> getCriteria() {
        return criteria;
    }

    public void setCriteria(List<String> criteria) {
        this.criteria = criteria;
    }

    public Map<String, List> getLists() {
        return lists;
    }

    public void setLists(Map<String, List> lists) {
        this.lists = lists;
    }

    public Map<String, Date> getDates() {
        return dates;
    }

    public void setDates(Map<String, Date> dates) {
        this.dates = dates;
    }

    public List<SelectDTO> getSelects() {
        return selects;
    }

    public void setSelects(List<SelectDTO> selects) {
        this.selects = selects;
    }

    public List<QuerySpecificDTO> getSpecialRequests() {
        return specialRequests;
    }

    public void setSpecialRequests(List<QuerySpecificDTO> specialRequests) {
        this.specialRequests = specialRequests;
    }
    
    public void addJoin(String searchkey, String join) {
        if(!StringHelper.stringListHasSubstring(joins, searchkey)) {
            joins.add(join);
        }
    }

}
