// LINT_TAG DB305334EAB86D0F22F6EE8084C8C01FB6058A56FBBCD6E5A0C30FAA9947FB9C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class AuditCompletionDetailGroupsDTO {
    private String groupBy;
    private Long count;
    private List<AmCompletionReportDTO> audits;

    public List<AmCompletionReportDTO> getAudits() {
        return audits;
    }

    public void setAudits(List<AmCompletionReportDTO> audits) {
        this.audits = audits;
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
