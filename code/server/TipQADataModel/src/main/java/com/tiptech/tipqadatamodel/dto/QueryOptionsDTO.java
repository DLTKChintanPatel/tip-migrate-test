// LINT_TAG 54B28E061C2299704CA838DBECE4FF9DABB28C684EA52E53B930C19D529B3693
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.query.NativeQuery;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 *
 * @author pkk
 */
public class QueryOptionsDTO implements Serializable {

    private List<String> joins;
    private List<String> criteria;
    private Map<String, List> lists;
    private Map<String, Object> parameters;
    private Map<String, Date> dates;
    private List<SelectDTO> selects;
    private List<QuerySpecificDTO> specialRequests;
    private Map<String, Boolean> offlineNonDbFilter;
    private Set<String> skipUtcConversionKeys;

    public Map<String, Boolean> getOfflineNonDbFilter() {
        return offlineNonDbFilter;
    }

    public void setOfflineNonDbFilter(Map<String, Boolean> offlineNonDbFilter) {
        this.offlineNonDbFilter = offlineNonDbFilter;
    }


    public QueryOptionsDTO() {
        this.joins = new LinkedList<>();
        this.criteria = new ArrayList<>();
        this.lists = new HashMap<>();
        this.parameters = new HashMap<>();
        this.dates = new HashMap<>();
        this.selects = new LinkedList<>();
        this.specialRequests = new ArrayList<>();
        this.offlineNonDbFilter = new HashMap<>();
        this.skipUtcConversionKeys = new HashSet<>();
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

    public void setQueryParameter(NativeQuery query, String sql) {
        lists.entrySet().forEach((condition) -> {
            setListParameter(query, sql, condition.getKey(), condition.getValue());
        });
        parameters.entrySet().forEach((condition) -> {
            setParameter(query, sql, condition.getKey(), condition.getValue());
        });
        dates.entrySet().forEach((condition) -> {
            setDateParameter(query, sql, condition.getKey(), condition.getValue());
        });
    }

    private void setListParameter(NativeQuery query, String sql, String parameterName, List parameterValue) {
        if (sql.contains(":"+parameterName)) {
            query.setParameterList(parameterName, parameterValue);
        }
    }
    
    private void setParameter(NativeQuery query, String sql, String parameterName, Object parameterValue) {
        if (sql.contains(":"+parameterName)) {
            query.setParameter(parameterName, parameterValue);
        }
    }

    private void setDateParameter(NativeQuery query, String sql, String parameterName, Date parameterValue) {
        if (sql.contains(":"+parameterName)) {
            query.setParameter(parameterName, parameterValue, TemporalType.DATE);
        }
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

    public Map<String, Object> getParameters() {
        return parameters;
    }

    public void setParameters(Map<String, Object> parameters) {
        this.parameters = parameters;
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

    public Set<String> getSkipUtcConversionKeys() {
        return skipUtcConversionKeys;
    }

    public void setSkipUtcConversionKeys(Set<String> skipUtcConversionKeys) {
        this.skipUtcConversionKeys = skipUtcConversionKeys;
    }

    public void addSkipUtcConversionKey(String key) {
        if (this.skipUtcConversionKeys == null) {
            this.skipUtcConversionKeys = new HashSet<>();
        }
        this.skipUtcConversionKeys.add(key);
    }

    public boolean shouldSkipUtcConversion(String key) {
        return this.skipUtcConversionKeys != null && this.skipUtcConversionKeys.contains(key);
    }
    
    public void addJoin(String searchkey, String join) {
        if(!StringHelper.stringListHasSubstring(joins, searchkey)) {
            joins.add(join);
        }
    }

}
