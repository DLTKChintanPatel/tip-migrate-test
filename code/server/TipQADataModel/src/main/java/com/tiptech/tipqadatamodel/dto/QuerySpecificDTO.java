// LINT_TAG C55A1FAEB4A879B1A0A268C9B5316D8F6E08C189B1F02ACC0152D1F570D55A16
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.QOperation;
import java.io.Serializable;
import java.util.List;

/**
 *
 * @author Paul
 */
public class QuerySpecificDTO implements Serializable {

    private String name;
    private QOperation op;
    private List values;
    private String relation;
    private boolean first;

    public QuerySpecificDTO() {
        first = false;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public QOperation getOp() {
        return op;
    }

    public void setOp(QOperation op) {
        this.op = op;
    }

    public List getValues() {
        return values;
    }

    public void setValues(List values) {
        this.values = values;
    }

    public String getRelation() {
        return relation;
    }

    public void setRelation(String relation) {
        this.relation = relation;
    }

    public boolean isFirst() {
        return first;
    }

    public void setFirst(boolean first) {
        this.first = first;
    }

}
