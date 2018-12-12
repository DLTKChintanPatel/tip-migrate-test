// LINT_TAG 9D65FFDE5C25D4EB4570606ADADDD7F6A416B88C1DCEF78F0A8B9A88314EF802
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author rs
 */
public class AuditCompletionDetailGroupsDTO {
    private String groupBy;
    private Long count;
    private List<auditCompletionAmsnReport> amsnList = new ArrayList<>();

    public List<auditCompletionAmsnReport> getAmsnList() {
        return amsnList;
    }

    public void setAmsnList(List<auditCompletionAmsnReport> amsnList) {
        this.amsnList = amsnList;
    }
    
    public void addAmsnList(auditCompletionAmsnReport amsnList){
        this.amsnList.add(amsnList);
    }

    public String getGroupBy() {
        return groupBy;
    }

    public void setGroupBy(String groupBy) {
        this.groupBy = groupBy;
    }

    public Long getCount() {
        return count;
    }

    public void setCount(Long count) {
        this.count = count;
    }
    
}
