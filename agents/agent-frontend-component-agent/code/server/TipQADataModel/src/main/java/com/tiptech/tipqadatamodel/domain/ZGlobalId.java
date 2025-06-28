// LINT_TAG 8BE83E58D3AA30850A844EAAAC09B873AD9838751CBE8910385D63A02EBF1E95
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author Paul
 */
public class ZGlobalId extends DomainBase {

    private String name;
    private long nextId;

    public ZGlobalId() {
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public long getNextId() {
        return nextId;
    }

    public void setNextId(long nextId) {
        this.nextId = nextId;
    }

}
