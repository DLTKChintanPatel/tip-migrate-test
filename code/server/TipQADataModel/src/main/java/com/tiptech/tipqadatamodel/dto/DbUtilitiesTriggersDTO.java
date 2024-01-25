// LINT_TAG EA74ECCF728DE7268425FEF5876E475BBE48EF1971A59750C3AEA55390BDBA33
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author mwi
 */
public class DbUtilitiesTriggersDTO {
    private String tableName;
    private String triggerName;
    private String triggerText;
        
    public DbUtilitiesTriggersDTO(Object[] element) {
        this.tableName = (String)element[0];
        this.triggerName = (String)element[1];
        this.triggerText = (String)element[2];
    }

    public String getTableName() {
        return tableName;
    }

    public void setTableName(String tableName) {
        this.tableName = tableName;
    }

    public String getTriggerName() {
        return triggerName;
    }

    public void setTriggerName(String triggerName) {
        this.triggerName = triggerName;
    }

    public String getTriggerText() {
        return triggerText;
    }

    public void setTriggerText(String triggerText) {
        this.triggerText = triggerText;
    }   
    
    @Override
    public String toString() {
        return tableName + "|" + triggerName + "|" + triggerText;
    }
}
