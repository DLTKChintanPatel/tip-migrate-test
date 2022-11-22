// LINT_TAG 9A285676A2FBDF3C8BBF558BA74EE3C5BC84AF6F7AD18AFF4335939530F48ACF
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
