// LINT_TAG 62112616BC99E86CDF166ABE8F38DD87777067B4DBD806DD8B57EC96324D7472
package com.tiptech.dbupdaterapplication;

import java.util.Map;
import java.util.Set;

public class DatabaseTableProperties {
    private  Map<String, Map<String, DatabaseColumnProperties>> columnProperties;
    private Map<String, Set<String>> tableIndexProperties;
    private Map<String, Boolean> isTableIndexUnique;
    private Map<String, Set<String> > indexListOfTable;

    public Map<String, Map<String, DatabaseColumnProperties>> getColumnProperties() {
        return columnProperties;
    }

    public void setColumnProperties(Map<String, Map<String, DatabaseColumnProperties>> columnProperties) {
        this.columnProperties = columnProperties;
    }

    public Map<String, Set<String>> getTableIndexProperties() {
        return tableIndexProperties;
    }

    public void setTableIndexProperties(Map<String, Set<String>> tableIndexProperties) {
        this.tableIndexProperties = tableIndexProperties;
    }

    public Map<String, Boolean> getIsTableIndexUnique() {
        return isTableIndexUnique;
    }

    public void setIsTableIndexUnique(Map<String, Boolean> isTableIndexUnique) {
        this.isTableIndexUnique = isTableIndexUnique;
    }

    public Map<String, Set<String>> getIndexListOfTable() {
        return indexListOfTable;
    }

    public void setIndexListOfTable(Map<String, Set<String>> indexListOfTable) {
        this.indexListOfTable = indexListOfTable;
    }
}
