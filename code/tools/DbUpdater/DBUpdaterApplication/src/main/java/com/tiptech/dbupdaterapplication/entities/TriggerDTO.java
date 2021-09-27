// LINT_TAG 464FC683F892040EF732914C84D5301DCB5FED2B4ED6629D50CBE081E9B30D4C
package com.tiptech.dbupdaterapplication.entities;

public class TriggerDTO {
    public String triggerName;
    public String tableName;

    public TriggerDTO() {
    }

    public TriggerDTO(String triggerName, String tableName) {
        this.triggerName = triggerName;
        this.tableName = tableName;
    }

    public String getTriggerName() {
        return triggerName;
    }

    public void setTriggerName(String triggerName) {
        this.triggerName = triggerName;
    }

    public String getTableName() {
        return tableName;
    }

    public void setTableName(String tableName) {
        this.tableName = tableName;
    }
}
