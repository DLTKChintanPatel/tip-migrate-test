// LINT_TAG B0AAD877411EC7BE1EE2EBC10DEEF103257E4A167BE771C3306524E5C7C48478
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
public class BetterQueryOptionsDTO implements Serializable {

    private List<String> joins;
    private Map<String, String> criteria;
    private Map<String, Long> numbers;
    private Map<String, List<String>> lists;
    private Map<String, Date> dates;
    private List<SelectDTO> selects;
    private List<QuerySpecificDTO> specialRequests;

    public BetterQueryOptionsDTO() {
        this.joins = new LinkedList<>();
        this.criteria = new HashMap<>();
        this.numbers = new HashMap<>();
        this.lists = new HashMap<>();
        this.dates = new HashMap<>();
        this.selects = new LinkedList<>();
        this.specialRequests = new ArrayList<>();
    }

    public BetterQueryOptionsDTO(List<String> joins, Map<String, String> criteria, Map<String, Long> numbers, Map<String, List<String>> variables, Map<String, Date> dates) {
        if(joins != null) {
            this.joins = joins;
        } else {
            this.joins = new ArrayList<>();
        }
        if(criteria != null) {
            this.criteria = criteria;
        } else {
            this.criteria = new HashMap<>();
        }
        if(numbers != null) {
            this.numbers = numbers;
        } else {
            this.numbers = new HashMap<>();
        }
        if(variables != null) {
            this.lists = variables;
        } else {
            this.lists = new HashMap<>();
        }
        if(dates != null) {
            this.dates = dates;
        } else {
            this.dates = new HashMap<>();
        }
    }

    public BetterQueryOptionsDTO(List<String> joins, Map<String, String> criteria) {
        if(joins != null) {
            this.joins = joins;
        } else {
            this.joins = new ArrayList<>();
        }
        if(criteria != null) {
            this.criteria = criteria;
        } else {
            this.criteria = new HashMap<String, String>();
        }
        this.lists = new HashMap();
    }

    public List<String> getJoins() {
        return joins;
    }

    public void setJoins(List<String> joins) {
        this.joins = joins;
    }

    public Map<String, String> getCriteria() {
        return criteria;
    }

    public void setCriteria(Map<String, String> criteria) {
        this.criteria = criteria;
    }
    
    public Map<String, Long> getNumbers() {
        return numbers;
    }

    public void setNumbers(Map<String, Long> numbers) {
        this.numbers = numbers;
    }

    public Map<String, List<String>> getLists() {
        return lists;
    }

    public void setLists(Map<String, List<String>> lists) {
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
